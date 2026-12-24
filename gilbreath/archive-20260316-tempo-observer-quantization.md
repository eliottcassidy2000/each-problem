# S116n29: exact quantization margin for a ratio observer

[Archived source](https://github.com/eliottcassidy2000/math/commit/0f222233f7587b95373fcdb9ee94c14a356c1104). The session compares two different nearest-ratio rules: additive distance selects the reference interval, while the reported signed error is in log units. These rules do not generally select the same interval.

For adjacent positive references a<b, the additive decision boundary is (a+b)/2. The log-distance boundary is sqrt(ab), since |log(r/a)|=|log(r/b)| between a and b precisely when r²=ab. Thus disagreement occurs on the open interval (sqrt(ab),(a+b)/2), with additive choosing a and log choosing b. For neighboring references 1 and 9/8, the exact band is (3sqrt(2)/4,17/16); its width is positive, and the geometric midpoint stays the boundary under reciprocal reflection while the arithmetic rule does not. More generally a reported ratio interval certifies a label only if the whole interval sits in a single decision cell, with ties treated explicitly.

This is an observer-calibration transfer, not a claim about prime gaps or Gilbreath. No audio was fetched, reproduced, or reanalyzed.