"""Dependency-free static-site checks; run with Python's unittest runner."""
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[1]

HTML_ROUTES = [
    "index.html",
    "404.html",
    "work/index.html",
    "contact/index.html",
    "side-quests/index.html",
    "blog/index.html",
    "blog/redis-open-source-async-cluster/index.html",
    "blog/voice-first-business-software/index.html",
    "blog/vmnebula-agent-cloud-with-spending-limit/index.html",
    "resume.html",
]

TEXT_FILES = [
    "index.html",
    "404.html",
    "resume.html",
    "resume.md",
    "llms.txt",
    "llms-full.txt",
    "README.md",
    "assets/data--RBObi_u.js",
    "assets/geminiCall-CdGN5qre.js",
]

class SiteTests(unittest.TestCase):
    def test_all_routes_present_and_branded_muhammad_only(self):
        for rel in HTML_ROUTES:
            with self.subTest(route=rel):
                src = (ROOT / rel).read_text()
                self.assertTrue(src.lower().startswith("<!doctype html>"))
                self.assertIn("Muhammad", src)
                self.assertNotIn("Muhammad Osama Amin", src)
                self.assertNotIn("profile:last_name", src)

    def test_no_full_name_or_private_data_leaks(self):
        for rel in TEXT_FILES:
            with self.subTest(file=rel):
                src = (ROOT / rel).read_text()
                self.assertNotRegex(src, r'Muhammad Osama|Osama Amin|muhammad\.osama@|osamaaminemail@|muhammad-osama-amin')
                self.assertNotRegex(src, r'\+92[\s\d-]{9,}|\b\d{5}-\d{7}-\d\b')
                self.assertNotRegex(src, r'gh[pousr]_[A-Za-z0-9]{20,}')
        self.assertFalse((ROOT / "Muhammad_Osama_Amin_CV_Tech.pdf").exists())

    def test_assets_exist(self):
        self.assertTrue((ROOT / "og.png").read_bytes().startswith(b"\x89PNG"))
        self.assertIn(">M<", (ROOT / "favicon.svg").read_text())
        self.assertNotIn("OA", (ROOT / "favicon.svg").read_text())

if __name__ == "__main__":
    unittest.main()
