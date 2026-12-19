"""Tests for next-match/calendar/event helpers and position arrows."""
from datetime import datetime, timedelta
from pathlib import Path
import importlib.util
import sys
import types
import unittest

PKG = Path(__file__).resolve().parents[1] / "custom_components" / "fbm"
pkg = types.ModuleType("fbm_team_matches_pkg")
pkg.__path__ = [str(PKG)]
sys.modules[pkg.__name__] = pkg
spec = importlib.util.spec_from_file_location(
    pkg.__name__ + ".team_matches", PKG / "team_matches.py")
mod = importlib.util.module_from_spec(spec)
sys.modules[spec.name] = mod
spec.loader.exec_module(mod)

MATCHES = [
    {"id": "m1", "local": "Pinto", "visitante": "Rival", "estado": "finished",
     "fecha": "01/11/2026", "hora": "12:00", "jornada": 1,
     "marcador": {"local": 50, "visitante": 40}},
    {"id": "m2", "local": "Otro", "visitante": "Pinto", "estado": "scheduled",
     "fecha": "20/12/2026", "hora": "13:45", "jornada": 9,
     "campo": "Pabellón Andrés Casado", "direccion": "Avda. Juan Carlos I, 12",
     "escudo_local": "escudo-otro", "escudo_visitante": "escudo-pinto",
     "img_local": "x" * 2000},
    {"id": "m3", "local": "Pinto", "visitante": "Lejos", "estado": "scheduled",
     "fecha": "10/01/2027", "hora": "10:00", "jornada": 10},
    {"id": "m4", "local": "Ajeno", "visitante": "Otro", "estado": "scheduled",
     "fecha": "19/12/2026", "hora": "10:00", "jornada": 9},
]


class TeamMatchesTests(unittest.TestCase):
    def test_anchor_name_from_standings_then_label(self):
        ranking = [{"id": "t1", "equipo": "Pinto"}]
        self.assertEqual(mod.anchor_team_name(
            {"anchor_team_id": "t1", "team_name": "Old"}, ranking), "Pinto")
        self.assertEqual(mod.anchor_team_name(
            {"anchor_team_id": "zz", "team_name": "Pinto"}, ranking), "Pinto")
        self.assertIsNone(mod.anchor_team_name({}, []))

    def test_next_match_picks_anchor_future_with_maps(self):
        now = datetime(2026, 12, 16, 12, 0, tzinfo=mod.MADRID)
        match = mod.next_match(MATCHES, "Pinto", now)
        self.assertEqual(match["id"], "m2")
        self.assertEqual(match["opponent"], "Otro")
        self.assertFalse(match["home"])
        self.assertIn("2026-12-20T13:45", match["start"])
        self.assertIn("google.com/maps", match["maps_url"])
        self.assertIn("Andr%C3%A9s", match["maps_url"])
        self.assertEqual(match["escudo_local"], "escudo-otro")
        self.assertEqual(match["escudo_visitante"], "escudo-pinto")
        self.assertNotIn("img_local", match)  # oversized crest dropped

    def test_next_match_none_without_future(self):
        now = datetime(2027, 6, 1, tzinfo=mod.MADRID)
        self.assertIsNone(mod.next_match(MATCHES, "Pinto", now))
        self.assertIsNone(mod.next_match(MATCHES, None, now))

    def test_calendar_events_range_and_duration(self):
        start = datetime(2026, 12, 1, tzinfo=mod.MADRID)
        end = datetime(2026, 12, 31, tzinfo=mod.MADRID)
        events = mod.calendar_events(MATCHES, "Pinto", start, end)
        self.assertEqual([e["uid"] for e in events], ["m2"])
        self.assertEqual(events[0]["end"] - events[0]["start"],
                         timedelta(hours=2))
        self.assertIn("Pabellón", events[0]["location"])

    def test_newly_finished_diff(self):
        before = [{**MATCHES[0], "estado": "scheduled", "marcador": None}]
        fresh = mod.newly_finished(before, MATCHES, "Pinto")
        self.assertEqual([m["id"] for m in fresh], ["m1"])
        self.assertEqual(fresh[0]["score"], {"local": 50, "visitante": 40})
        self.assertEqual(mod.newly_finished(MATCHES, MATCHES, "Pinto"), [])

    def test_position_deltas_skip_intra_round(self):
        current = [{"id": "a", "posicion": 1, "jugados": 9},
                   {"id": "b", "posicion": 3, "jugados": 9},
                   {"id": "c", "posicion": 2, "jugados": 9}]
        intra = [{"id": "a", "posicion": 2, "jugados": 9},
                 {"id": "b", "posicion": 1, "jugados": 9},
                 {"id": "c", "posicion": 3, "jugados": 9}]
        previous = [{"id": "a", "posicion": 3, "jugados": 8},
                    {"id": "b", "posicion": 1, "jugados": 8},
                    {"id": "c", "posicion": 2, "jugados": 8}]
        self.assertEqual(mod.position_deltas(current, [intra, previous]),
                         {"a": 2, "b": -2, "c": 0})
        self.assertEqual(mod.position_deltas(current, []), {})
        self.assertEqual(mod.position_deltas(current, [intra]), {})

    def test_standings_by_round_points_and_deltas(self):
        ranking = [{"id": "a", "equipo": "A"}, {"id": "b", "equipo": "B"},
                   {"id": "c", "equipo": "C"}]
        matches = [
            {"jornada": 1, "local": "A", "visitante": "B",
             "marcador": {"local": 50, "visitante": 40}},
            {"jornada": 1, "local": "C", "visitante": "A",
             "marcador": {"local": 30, "visitante": 60}},
            {"jornada": 2, "local": "B", "visitante": "C",
             "marcador": {"local": 70, "visitante": 20}},
            {"jornada": 2, "local": "A", "visitante": "B",
             "marcador": {"local": 10, "visitante": 90}},
            {"jornada": 3, "local": "A", "visitante": "C",
             "marcador": None},
        ]
        rounds = mod.standings_by_round(matches, ranking)
        self.assertEqual([r["jornada"] for r in rounds], [1, 2])
        first = rounds[0]["clasificacion"]
        self.assertEqual([(r["equipo"], r["puntos"]) for r in first],
                         [("A", 4), ("B", 1), ("C", 1)])
        self.assertNotIn("delta_posicion", first[0])
        second = rounds[1]["clasificacion"]
        self.assertEqual([r["equipo"] for r in second], ["B", "A", "C"])
        deltas = {r["equipo"]: r.get("delta_posicion") for r in second}
        self.assertEqual(deltas, {"B": 1, "A": -1, "C": None})
        self.assertEqual(mod.standings_by_round([], ranking), [])


if __name__ == "__main__":
    unittest.main()
