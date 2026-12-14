import importlib.util
from pathlib import Path
import unittest
from unittest.mock import Mock

path = Path(__file__).resolve().parents[1] / "custom_components/fbm/match_history.py"
spec = importlib.util.spec_from_file_location("match_history", path)
history = importlib.util.module_from_spec(spec)
spec.loader.exec_module(history)


class HistoryTest(unittest.TestCase):
    def test_summary_is_anonymous_and_keeps_zero_clock(self):
        row = {"numero_periodo": 6, "accion_tipo": "A3", "tiempo_partido": 0,
               "componente_id": "private", "dorsal": "17"}
        result = history.summarize_history({"envivo": {"historialacciones": [
            row, dict(row, eliminado=True), dict(row, publicado=False), None]}})
        self.assertEqual(result["rejected"], 1)
        self.assertEqual(result["periods"]["6"]["type_A3"], 1)
        self.assertEqual(result["periods"]["6"]["tiempo_partido"], 1)
        self.assertNotIn("private", str(result))

    def test_missing_and_empty(self):
        self.assertEqual(history.summarize_history({})["status"], "missing_history")
        self.assertEqual(history.summarize_history(
            {"envivo": {"historialacciones": []}})["status"], "empty")

    def test_archived_result_required(self):
        archive = Mock()
        archive.followed.return_value = [{}]
        match = {"id": "a"}
        archive.latest.return_value = {"payload": {"partidos": [match]}}
        entry = {"competitions_archive_factory": lambda path: archive,
                 "competitions_sqlite_path": "unused"}
        self.assertFalse(history.archived_result(entry, "a"))
        match["marcador"] = {"local": 50, "visitante": 31}
        self.assertTrue(history.archived_result(entry, "a"))
        self.assertFalse(history.archived_result(entry, "b"))

    def test_timeline_orders_and_assigns_sides_from_score(self):
        shot = {"numero_periodo": 1, "tiempo_partido": "06:23", "accion_tipo": "CANASTA-2P",
                "puntos_local": 2, "puntos_visitante": 0, "equipo_id": 41,
                "autoincremental_id": 2, "dorsal": "7", "componente_id": "private"}
        change = dict(shot, accion_tipo="CAMBIO-JUGADOR-ENTRA", autoincremental_id=1,
                      puntos_local=0, tiempo_partido="08:00")
        data = {"envivo": {"historialacciones": [dict(shot, eliminado="1"), shot, change]}}
        events = history.match_timeline(data)["events"]
        self.assertEqual([e["clock"] for e in events], ["08:00", "06:23"])
        self.assertEqual(events[0]["side"], "local")
        self.assertNotIn("private", str(events))

    def test_reverse_scores_keep_fouls_and_period_totals(self):
        def row(index, period, clock, action, team, score):
            return {"autoincremental_id": index, "numero_periodo": period,
                    "tiempo_partido": clock, "accion_tipo": action, "equipo_id": team,
                    "puntos_local": score[0], "puntos_visitante": score[1], "dorsal": "X"}

        rows = [row(1, 1, "00:07:54.7", "CANASTA-2P", 41, [2, 3]),
                row(2, 1, "00:06:30.0", "FALTA-COMETIDA", 42, [0, 0]),
                row(3, 2, "00:08:00.0", "CAMBIO-JUGADOR-ENTRA", 42, [0, 0]),
                row(4, 2, "00:07:00.0", "CANASTA-3P", 42, [0, 3])]
        events = history.match_timeline({"envivo": {"historialacciones": rows[::-1]}},
                                        {"jugadoresvisitantes": [{"dorsal": "X", "nombre": "Test"}]})["events"]
        self.assertEqual([e["score"] for e in events], [[2, 0], [2, 0], [2, 0], [2, 3]])
        self.assertEqual(events[1]["name"], "Test")
