"""WSGI endpoint for a Chess.com stat card.

Mount ``app`` in the Python web server and request ``/api/chess/<username>``.
The endpoint returns JSON that a TSX frontend can load with ``fetch``.
"""

import json
import re
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


API_ROOT = "https://api.chess.com/pub"
USERNAME_PATTERN = re.compile(r"^[A-Za-z0-9_-]{1,25}$")


def _get_json(url):
	request = Request(url, headers={"User-Agent": "ChessStatsCard/1.0"})
	with urlopen(request, timeout=8) as response:
		return json.loads(response.read().decode("utf-8"))


def get_player_card(username):
	"""Fetch public player information and current bullet/blitz/rapid ratings."""
	if not isinstance(username, str) or not USERNAME_PATTERN.fullmatch(username):
		raise ValueError("Invalid Chess.com username")

	profile = _get_json(f"{API_ROOT}/player/{username}")
	stats = _get_json(f"{API_ROOT}/player/{username}/stats")

	def last_rating(game):
		value = stats.get(f"chess_{game}", {}).get("last", {}).get("rating")
		return value if isinstance(value, (int, float)) else None

	return {
		"username": profile.get("username", username),
		"name": profile.get("name"),
		"avatar": profile.get("avatar"),
		"profileUrl": profile.get("url"),
		"country": (profile.get("country") or "").rsplit("/", 1)[-1] or None,
		"followers": profile.get("followers"),
		"ratings": {
			"bullet": last_rating("bullet"),
			"blitz": last_rating("blitz"),
			"rapid": last_rating("rapid"),
		},
	}


def app(environ, start_response):
	"""Minimal WSGI app; mount it behind your existing web server."""
	path = environ.get("PATH_INFO", "")
	match = re.fullmatch(r"/api/chess/([A-Za-z0-9_-]{1,25})/?", path)
	status = "200 OK"
	try:
		if match is None:
			status = "404 Not Found"
			payload = {"error": "Use /api/chess/<username>"}
		else:
			payload = get_player_card(match.group(1))
	except (HTTPError, URLError, TimeoutError, json.JSONDecodeError):
		status = "502 Bad Gateway"
		payload = {"error": "Chess.com data is temporarily unavailable"}
	except ValueError as exc:
		status = "400 Bad Request"
		payload = {"error": str(exc)}

	body = json.dumps(payload).encode("utf-8")
	start_response(status, [
		("Content-Type", "application/json; charset=utf-8"),
		("Content-Length", str(len(body))),
		("Access-Control-Allow-Origin", "*"),
		("Cache-Control", "public, max-age=300"),
	])
	return [body]
