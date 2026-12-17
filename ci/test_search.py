"""Recount public study inputs and guard the commercial copy in the canonical site."""
import csv
import json
from pathlib import Path
import unittest


SITE = Path("site")
DOWNLOADS = SITE / "data/downloads"


def rows(name):
    with (DOWNLOADS / name).open(encoding="utf-8-sig", newline="") as stream:
        return list(csv.DictReader(stream))


class SearchEvidence(unittest.TestCase):
    def test_payment_plan_samples(self):
        for name, total, relevant, advertisers, flags in [
            ("india-dubai-2026-09-29-ads.csv", 934, 521, 216, {"payment_plan": 379, "nri_mention": 3}),
            ("dubai-meta-audit-2026-09-26-buy.csv", 1402, 984, 424,
             {"payment_plan": 403, "price_aed": 495, "permit_in_text": 27}),
        ]:
            sample = rows(name)
            self.assertEqual(len(sample), total)
            selected = [r for r in sample if r["relevant"] == "1"]
            self.assertEqual(len(selected), relevant)
            self.assertEqual(len({r["advertiser_name"] for r in selected}), advertisers)
            for column, count in flags.items():
                self.assertEqual(sum(int(r[column]) for r in selected), count)

    def test_retained_vs_deduplicated_bangalore_links(self):
        method = json.loads((DOWNLOADS / "meta-audit-2026-08-09-method.json").read_text())
        self.assertEqual(method["retained_scored_rows"], 152)
        for side, retained, links, names in [("sell", 56, 51, 41), ("buy", 96, 96, 45)]:
            sample = rows(f"meta-audit-2026-08-09-{side}.csv")
            self.assertEqual(method["sides"][side]["retained_rows"], retained)
            self.assertEqual(len(sample), links)
            self.assertEqual(len({r["library_url"] for r in sample}), links)
            self.assertEqual(len({r["advertiser_name"] for r in sample}), names)

    def test_published_scope(self):
        self.assertIn("minimum of four months", (SITE / "tools/marketing-cost-calculator.html").read_text())
        for name in ["pricing/index.html", "llms.txt", "llms-full.txt"]:
            copy = (SITE / name).read_text()
            self.assertIn("four months", copy)
            self.assertIn("Month 1", copy)
            self.assertNotIn("paid market diagnostic", copy)
        self.assertNotIn("unit we price against", (SITE / "guides/cost-per-qualified-lead-real-estate.html").read_text())
