# A golden-ratio potential improves the returning-grammar witness bound

Transfer 395/5415, S195. Source [logarithmic growth](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session195/logarithmic-growth/PROOF.md) proves every two grammar steps double R and bound 2 floor(log2 H)+1. Its physical [returning interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session195/rooted-interfaces/PROOF.md) states the arbitrary-gadget transfer. We improve the bound using a single common potential, not a matrix-specific fit.

State x=(h,e,R,d) and α=(sqrt(5)-1)/2, φ=1+α=1/α. Define

    P(x)=R+α(h-d).

This is positive and R<=P<=φ R by physical inequalities. Every reachable noninitial state has e<=d<=R/2, h<=R by the archive's invariant. Every actual non-singleton gadget has Q>=g>=1, B>=2d_G>=2 and h'>=R. Our claim: every grammar operation except removable K loops at initial x0=(1,1,1,1) increases P by a factor at least φ.

**Proof by exact algebra.** Since φα=1 and 1-α=α², φ P=φ R+h-d.

For moving singleton S, (h',e',R',d')=(h-e+R,h-e,h+R,h), so
    P'-φP = d-α e >=0.

For stationary sink D, (h',e',R',d')=(h,0,2R,d), so
    P'-φP = α²(R-h+d)>=0.

For stationary K, (h',e',R',d')=(h+R-e,d,2R-d,d), so
    P'-φP = R-α² h-α(d+e)
              >= R(1-α²-α)=0.
The inequality uses d+e<=R, valid after leaving the initial state; at x0 K fixes all coordinates and may be stripped.

For every non-singleton gadget M, preserving all four physical coordinates,
    P'=Qh+B R+α(h'-d_G h)
       >=h+d_G(2R-α h)+α R
       >=h+2R >=φ R+h-d.
The middle step uses d_G>=1 and h<=R so 2R-α h is positive. S,D,M inequalities also hold directly at x0. This proves the common potential theorem, for arbitrary actual gadget bank and no limit on individual gadget size.

## Sharpened witness bound

Choose any word of the grammar attaining H. Remove initial K loops and terminal D steps (D preserves h). If there are no remaining steps H=1. Otherwise its last step is not D, so its predecessor satisfies R<=H. With t reduced operations, P(x0)=1 and φ^(t-1)<=P(prelast)<=φ H. Hence

    t <= floor(log_φ H)+2.

Every count attained by the finite bank with maximum gadget size k has a physical witness with at most 1+k(floor(log_φ H)+2) vertices. The leading operation coefficient is 1/log2(φ)=1.44042 rather than the prior 2 per binary log. In particular it is an improvement for large H, not a sharper bound for every tiny H. This is a uniform grammar-growth certificate and exact finite-depth cutoff, not a proof that all admissible H are attained. It does not claim optimal φ growth or a new universal strong tournament minimum.

The potential also gives an exact bound for a run of stationary blocks and moving roots together. Unlike monitoring R alone over pairs of operations, this observer retains the marked deletion coordinate. Its irrational coefficient needs no approximate comparison: a+bα>=0 can be tested by comparing the integers 2a-b and b sqrt(5), squaring only in the opposite-sign case. Thus exact golden-ratio/Zeckendorf logarithmic clocks are legitimate search guards, not heuristic fits.

## Replay

From the singleton use S,K,D and four exact archive gadgets: transitive edge marked at sink or source, directed triangle, and the rooted H13 four-vertex gadget (its root deletion has H=3). Deduplicate full states at each depth, check every nontrivial transition through depth six by the exact integer radical comparison above. All 56090 checks pass, with 39036 distinct depth-six states under this small bank. This is a state-level verification of algebraic inequalities, not a general graph census.

Archive lenses: S183 odd-multiplier clock separation, S179 first-mismatch parser, S194 nonoverlapping SCC cut compensation. Peer [nine-prime joint stable-image proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798328553721999) likewise keeps information in the appropriate named register rather than assuming a scalar clock suffices. The present invariant is real ordered growth, not modular steering. No universal ternary return or general Chan--Pak solution follows.
