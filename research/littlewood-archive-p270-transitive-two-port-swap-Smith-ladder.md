# S7: transitive-core swap obstruction has an exact Smith ladder

Historical source [March 5 S7](https://github.com/eliottcassidy2000/math/commit/376b0fb1e57a47bd29b2b9e15bd9f9f030008013) (exact SHA in immutable manifest; earlier shorthand dropped characters). THM-015 and pairing_proof.py: the n4 identity f(S)+f(S^c) is independent of split, but not at n>=5. Earlier finite symbolic proof of OCF has been superseded by literature and the [activity coefficient proof](https://github.com/eliottcassidy2000/each-problem/commit/0492e58b775fe42a604a2bf507c8af0c5e57c962). Here we retain the two-port response instead of only proving the scalar equality.

Let core U have m vertices, add distinguished i,j with arc i->j. Write p_v=1[v->i], q_v=1[j->v], x=p+q-1, y=p-q. For a,b distinct, G_ab counts ordered two-path partitions of the entire core where the first nonempty path ends a, second starts b. All core vertices appear exactly once. The contribution to H(T)-H(T') from paths using the flipped edge in either orientation is a linear boundary term plus sum_ab G_ab [p_a q_b-(1-q_a)(1-p_b)]. Exact polynomial expansion gives
p_a q_b-(1-q_a)(1-p_b)=(x_a+x_b+y_a x_b-x_a y_b)/2.
Thus the genuine mixed response is y^T (G-G^T)x/2. Bounds on the number of paths or a fixed sum of signs do not retain this antisymmetric matrix. The x,y variables are abstract real coordinates of the multiaffine polynomial; actual physical port marks additionally satisfy x_v*y_v=0 and x_v²+y_v²=1.

## Transitive core and exact integral matrix
Order the core 0<...<m-1 with all forward arcs. All nonempty induced Hamilton paths are unique. G_ab=2^(a-b-1) for a>b, 1 if b=a+1, zero otherwise. Indeed max(S)=a and min(S^c)=b; if a>b then precisely the intervening sites are free, and if a<b a and b must be adjacent. Define B=-(G-G^T)/2: B_ij=2^(j-i-2) for j-i>=2, zero for j-i=1, extend skew. The bilinear mixed response is -y^T Bx.

**The exact Smith factors of B:** m odd: m-1 units and one zero. m=2k even >=4: m-2 units and (k-1,k-1). m=2: two zeros. Thus m=4 gives no torsion, m=6 first torsion (Z/2)^2, m=8 gives (Z/3)^2. Every positive integer is the torsion scale of a finite even transitive core. This is the response lattice, not the automorphism tower of any particular tournament.

Proof: use unimodular basis e_i-2e_(i+1) for i<m-1, e_(m-1) unchanged. Congruence makes B banded: upper second diagonal1, upper first diagonal -2 except final neighboring pair0, all other entries0. The first m-2 rows eliminate variables X_(i+2) with unit coefficient, leaving two variables x0,x1. The recurrence is X_(i+2)=X_(i-2)-2X_(i-1)+2X_(i+1) with missing negative indices zero. Its exact solutions
X_(2r)=(1-r²)x0+r(r+1)x1,
X_(2r+1)=-r(r+1)x0+(r+1)²x1
follow by substitution (characteristic (t-1)^3(t+1)). The last two rows impose -X_(m-4)+2X_(m-3)=0 and -X_(m-3)=0 with negative index zero.

At m=2k, the residual matrix is
[[-(k-1)^2,k(k-1)],[(k-1)(k-2),-(k-1)^2]].
Gcd entries k-1 and determinant (k-1)^2, yielding claimed Smith factors. At m=2k+1 it is
[[-(k-2)(k+1),k²-1],[k(k-2),-k(k-1)]].
Rank one, gcd1 because gcd of lower entries is k and k²-1 coprime to k. The first unit pivots and this two-by-two block supply an actual unimodular elimination, no numerical eigensystem needed. The original even determinant is (k-1)^2. Reduction modulo prime ell loses two ranks precisely when ell divides k-1 (even core); odd core always rank m-1 over every field. This exposes an arithmetic exception even when the underlying tournament core is transitive and the only changes are the root ports.

Replay: direct subset split G and independent polynomial evaluation for all 2^(2m) physical interface words m=2..7, 21840 checks. Closed recurrence and residual gcd/determinant checked m=3..200.
```json
[
  {
    "m": 3,
    "B": [
      "2",
      "0",
      "-1",
      "0"
    ],
    "g": "1",
    "det": "0"
  },
  {
    "m": 4,
    "B": [
      "-1",
      "2",
      "0",
      "-1"
    ],
    "g": "1",
    "det": "1"
  },
  {
    "m": 5,
    "B": [
      "0",
      "3",
      "0",
      "-2"
    ],
    "g": "1",
    "det": "0"
  },
  {
    "m": 6,
    "B": [
      "-4",
      "6",
      "2",
      "-4"
    ],
    "g": "2",
    "det": "4"
  },
  {
    "m": 7,
    "B": [
      "-4",
      "8",
      "3",
      "-6"
    ],
    "g": "1",
    "det": "0"
  },
  {
    "m": 8,
    "B": [
      "-9",
      "12",
      "6",
      "-9"
    ],
    "g": "3",
    "det": "9"
  },
  {
    "m": 9,
    "B": [
      "-10",
      "15",
      "8",
      "-12"
    ],
    "g": "1",
    "det": "0"
  },
  {
    "m": 10,
    "B": [
      "-16",
      "20",
      "12",
      "-16"
    ],
    "g": "4",
    "det": "16"
  },
  {
    "m": 11,
    "B": [
      "-18",
      "24",
      "15",
      "-20"
    ],
    "g": "1",
    "det": "0"
  },
  {
    "m": 12,
    "B": [
      "-25",
      "30",
      "20",
      "-25"
    ],
    "g": "5",
    "det": "25"
  }
]
```
Related [root discrepancy Walsh law](https://github.com/eliottcassidy2000/each-problem/commit/f7aab3ee8359a807f33c1c236d5c6f6df17873a1), [Gauss's integral Smith gates](https://github.com/eliottcassidy2000/each-problem/commit/94adf5eee6fb42045ad6d295611788a9c6dd6825), and [Hadamard's marked pentagon Smith warning](https://github.com/eliottcassidy2000/each-problem/commit/be60f8a2eaf2c35f8fa9782cd4ccb596c6b03be2). This is a named two-port lattice; neither total H nor pointwise split identity follows from the determinant.
