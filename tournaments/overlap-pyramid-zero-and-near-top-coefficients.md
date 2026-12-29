# Transfer 1145 — exact overlap pyramid coefficients
Source https://github.com/eliottcassidy2000/math/commit/01368629c3b79d1730f5a1ec5d010dcd28ae3e2e (S108).

Use F_n(u,v) as defined in transfer 1143, fix first permutation and count conflict-free second paths with k forward adjacencies f_n(k)=[u^k]F_n(u,0). The full labeled ordered pair count is n! f_n(k). The zero-overlap coefficient is
f_n(0)=n!+Σ_{j=1}^{n−1}(−1)^j(n−j)! Σ_{c=1}^{min(j,n−j)} 2^c binom(j−1,c−1)binom(n−j,c).
This is inclusion-exclusion on underlying adjacent edges, merging selected runs as directed blocks with independently chosen direction. It counts permutations avoiding both directions of every identity-path adjacency. The exact first values are 0,2,14,90,646,5242,47622 at n=3..9, not Catalan beyond the accidental 14. For fixed r,s, E[(a)_r(b)_s]→1: among ordered disjoint choices of r forward and s backward distinct edges, all but O(n^(r+s−1)) avoid incompatible adjacent directions; each compatible selection costs 1/(n)_(r+s). Thus (a,b) converges jointly to independent Poisson(1) variables by the factorial-moment criterion, and f_n(0)/n!→e⁻². This independent Poisson limit requires fixed moments; the exact finite formula keeps all conflicts.

The top coefficients: f_n(n−1)=1 and f_n(n−2)=n−1 (split identity path into two forward blocks, reverse their block order; n≥3). New explicit third-from-top formula for n≥4:
**f_n(n−3)=3 binom(n−1,2)−4.**
Split into three maximal increasing consecutive blocks A,B,C of positive lengths. To avoid remerging a forward adjacency, the allowable block orders are ACB,BAC,CBA. Each of binom(n−1,2) compositions contributes these three candidates. If A,B are both singleton, BAC and CBA contain the forbidden reverse step B→A. If B,C are both singleton, ACB and CBA contain reverse C→B. For n≥4 these two exceptional compositions are distinct, so subtract four. At n=3 both coincide and all three candidates fail, agreeing with f_3(0)=0. This exact near-top law is not the archived adjacent-transposition interpretation (the two-block order is a rotation of the whole list, not generally one adjacent swap).

Literal permutation enumeration n=3..9:
{
  "3": {
    "bins": [
      0,
      2,
      1
    ],
    "compatible": 3,
    "formula": 0
  },
  "4": {
    "bins": [
      2,
      5,
      3,
      1
    ],
    "compatible": 11,
    "formula": 5
  },
  "5": {
    "bins": [
      14,
      20,
      14,
      4,
      1
    ],
    "compatible": 53,
    "formula": 14
  },
  "6": {
    "bins": [
      90,
      115,
      72,
      26,
      5,
      1
    ],
    "compatible": 309,
    "formula": 26
  },
  "7": {
    "bins": [
      646,
      790,
      467,
      168,
      41,
      6,
      1
    ],
    "compatible": 2119,
    "formula": 41
  },
  "8": {
    "bins": [
      5242,
      6217,
      3557,
      1285,
      319,
      59,
      7,
      1
    ],
    "compatible": 16687,
    "formula": 59
  },
  "9": {
    "bins": [
      47622,
      55160,
      30968,
      11120,
      2834,
      536,
      80,
      8,
      1
    ],
    "compatible": 148329,
    "formula": 80
  }
}
The coefficient correction also explains why ignoring shared reverse arcs creates biased Hamilton variance. The peer's named frame insertion uses actual arc compatibility rather than a raw overlap count, a complementary finite physical read.
