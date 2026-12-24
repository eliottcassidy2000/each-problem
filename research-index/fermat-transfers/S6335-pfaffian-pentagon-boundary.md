# S6335 — Exact adversarial error radius of the full Pfaffian sign decoder

Source: [archived session](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pfaffian_pentagon_boundary_20261129). Status: proof/explicit conditional or restricted-model theorem as stated.

Assume n=2m≥4 and all signed perfect-matching Pfaffian terms are known without error. Read every raw arc direction once, allowing adversarial errors. The archive's difference code K consists of x_ij=s_i+s_j+c with Σs_i+mc=0. Its minimum Hamming distance is
D=min(2(n−2),m(m−1)).
For c=0 a nonzero allowed cut has even shore size a, hence smallest size a=2 or n−2, weight 2(n−2). For c=1 the support is the complement of a cut of size a(n−a) and a≡m mod2. This is minimized at a=m, giving m(m−1); both are attainable. At n=4,6,8 this gives D=2,6,12; for n≥8 D=2(n−2).

Consequently the exact universal raw error-correction budget for recovering the entire labeled tournament is floor((D−1)/2). For e below D/2 unique nearest-neighbor decoding in the affine fiber succeeds. For e≥ceil(D/2), take two codewords at distance D and split their differing coordinates as evenly as possible, producing a received list within e of both.

The same exact worst-case budget applies to recovering just H, the ordinary Hamilton path count. The archived even-path Walsh proof shows that the only global orientation translations fixing H are 0 and total reversal. A minimum-weight nonzero kernel word is neither, since D<binom(n,2). There is therefore an input on which its translation changes H, and the same midpoint adversarial argument defeats the scalar decoder. This is a full-read guarantee with exact matching-sign data, not an optimum for sparse read banks. It connects the pentagon decoder's error-free contact requirement to a precise robustness threshold.
