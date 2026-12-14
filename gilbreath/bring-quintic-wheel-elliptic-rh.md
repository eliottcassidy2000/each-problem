# Bring elliptic RH and the quintic wheel

**Target.** Prove eventual nonnegativity of the rational unmarked area on the deterministic cutoffs n⁴. This is equivalent to RH for 50.a3, not ζ or all motives.

**Established.** [Exact quartic sampling proof](https://github.com/eliottcassidy2000/math/commit/7ce3607d31d8903cbbfb71365efdff4c1ca447b8), [one prime-square ring count for the signed trace](https://github.com/eliottcassidy2000/math/commit/baffc305551dd05dea5cac75df52ac82eb32153e), and [auxiliary sharp products and cutoff barrier](https://github.com/eliottcassidy2000/math/commit/8b50eda37f5e8527c4c52d21de49330e2e6ebbf0). The quartic sampling proof never assumes the sign. Already the much weaker two-sided polynomial bound for the undamped product would imply RH.

**Failed shortcut.** Rank zero handles the continued Abel constant but gives no Tauberian control over the literal sharp cutoff of signed terms. The balanced hit/miss product cancels the problematic linear trace rather than bounding it.

**Next falsifiable test.** Derive a lower bound for the unmarked rational area at quartic cutoffs uniform in n, or find a reason this wheel representation provides new cancellation of its signed first moment rather than only a positive quadratic correction.

**Compact and family variants:** [Separate Mellin widths](https://github.com/eliottcassidy2000/math/commit/2e4ea47a4babfdfaa25a2809de3d6d5415a12863) give a rational test on quartic cutoffs supported in [X/2^272,X]. [A fixed conductor counterterm](https://github.com/eliottcassidy2000/math/commit/c41c6b40c58a55a78e5af6bc0c76b8d104d94b5e) gives a single test for any finite family of elliptic curves, including CM; no input analytic ranks are needed. Positivity remains open.
