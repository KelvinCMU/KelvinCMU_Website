"""Interpolate illustrative annualized IV quotes in percentage points."""
import json
from pathlib import Path

import numpy as np
from scipy.interpolate import RectBivariateSpline

months = [1, 3, 6, 12, 18, 24]
strikes = [70, 80, 90, 100, 110, 120, 130]
quotes = [
    [43, 33, 24, 18, 19, 23, 30],
    [39, 30, 22, 17, 18, 22, 27],
    [35, 27, 21, 16, 17, 20, 25],
    [32, 26, 21, 17, 17, 19, 23],
    [31, 26, 22, 19, 18, 20, 23],
    [31, 27, 23, 21, 20, 21, 24],
]
surface = RectBivariateSpline(months, strikes, quotes)
np.testing.assert_allclose(surface(months, strikes), quotes)
x = np.arange(70, 131)
y = np.arange(1, 25)
z = surface(y, x)
assert np.isfinite(z).all() and z.min() > 0
data = dict(strikes=x.tolist(), months=y.tolist(), iv=z.round(4).tolist())
target = Path(__file__).resolve().parents[1] / "public" / "surface.json"
target.write_text(json.dumps(data, allow_nan=False) + "\n")
