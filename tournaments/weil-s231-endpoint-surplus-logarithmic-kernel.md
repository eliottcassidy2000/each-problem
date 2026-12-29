# Transfer 601 — S213 (index 5248): unique-exit endpoint surplus, exact port budget and logarithmic kernel

Source: [S213 endpoint half-bound equality classification](https://github.com/eliottcassidy2000/math/commit/dd3ff0041d52ae31891525d94f5189937d235393), [one-apex arithmetic](https://github.com/eliottcassidy2000/math/commit/c8ee09aaad0f0a4770e88ba6d84d56bcc8d161a0). The archived theorem classifies surplus H-2e_a=1. The following extends the surplus to all positive values in the unique-exit sector and uses [the peer SCC kernel from Busch's minimum](https://github.com/eliottcassidy2000/each-problem/commit/c02c230222aefadceafa82a98f276705e9c68242). **Proved**, except explicitly named imported strong-minimum theorem. No unrestricted Chan–Pak solution.

## 1. Exact two-port surplus for arbitrary remaining tournament

Let a have unique outneighbor r, W=T-{a,r}, and R={w in W:r->w}. Assume W nonempty. Let H count Hamilton paths, e_a count those ending at a, and let K(W,R) count ordered pairs (I,J) of nonempty directed paths partitioning W, with last(I) in R and first(J) in R. Then
  t := H(T)-2e_a(T) = H(W)+K(W,R).

Proof: every path not ending at a either ends at r (precisely a path of W followed by a,r), or has form I,a,r,J with J nonempty and I possibly empty. The inherited endpoint injection moves the final a of a path ending at a to immediately before r, since a has only that outneighbor. Conversely deleting a from I,a,r,J and appending it at the end yields a legal path exactly when I is empty or last(I)->r. Indeed the last of J lies in W and beats a. This bijection accounts for exactly e_a paths. The remaining paths not ending at a either end at r, or have both I,J nonempty with the rejected predecessor last(I) beaten by r, and the required first(J) beaten by r. They are exactly the K pairs. Together with the e_a original paths this proves the identity. No assumption of transitivity for W.

Thus small t implies H(W)<=t, and the entire excess beyond H(W) is a named two-port cover count, not merely number of exits of r.

## 2. Uniform logarithmic surplus kernel for strong T
Let W's strong components be C_1 -> ... -> C_s. Strongness of T requires and suffices that R meets C_1: if not, C_1 dominates all other vertices including both a and r; if so r reaches C_1, hence all W, and every W vertex reaches r via a. Let j be the last component meeting R. If j>=2 then
  K(W,R)>=2^(j-2).
Choose u in R intersect C_1 and v in R intersect C_j. Let J begin at u and traverse all C_1, let I end at v by traversing all C_j; choose such Hamiltonian paths by cutting component Hamilton cycles (singleton separately). Every intermediate strong component independently goes wholly to I or J using one fixed internal path. All later components go to J. All concatenations use forward cross arcs, so each choice gives a distinct K pair. If K=0 then j=1.

Delete all singleton components of W strictly after C_j. This leaves t EXACTLY unchanged. H(W) is the product over components and those singleton factors are one. In every K pair, I ends in R and hence cannot touch any component after j, since arcs between components are all forward. Thus all vertices after j lie in J; removing the later singleton components gives a bijection of K pairs, with unique reinsertion in dominance order. Strongness survives. The remaining tournament retains a, r, every vertex in every nonsingleton component of W, and at most j singleton components. The cited SCC kernel gives at most 3 log_3 H(W) nonsingleton vertices. Consequently a strong unique-exit board with surplus t compresses to a strong unique-exit board of size at most
  4 + floor(3 log_3 t) + floor(log_2 max(1,t-H(W))).
The bound is deliberately uniform, not exact for t=1. This preserves t, not H or e_a separately. All surplus values with strong unique-exit realizers <=T may therefore be certified by a fixed finite enumeration on O(log T) vertices, using strong-minimum theorem, instead of unbounded ambient order. No such kernel is asserted for arbitrarily many exits of a.

## 3. Transitive W: every defect has an exact binary-ray grammar
Let m=|W| and W's order be 0,...,m-1. Put c_i=1 iff i in R; strongness requires c_0=1. By direct ordered-cover enumeration,
  t=1+2 sum_(i<j; c_i=c_j=1) w(j-i), w(d)=2^max(0,d-2).
To see this, in a K pair let last(I)=j, first(J)=i. For j<i the only possibility is adjacent j=i-1, one partition. For j>i, vertices strictly between i,j each choose their color freely and all exterior vertices are forced, giving 2^(j-i-1). Together each marked adjacent pair contributes 2, all longer pairs give the displayed weights. Equality t=1 forces exactly one marked site, as in S213.

The number of paths not ending at a is 1+sum c_i 2^(m-1-i), because J empty gives one, and J starting at i requires exactly that outgoing arc and leaves every higher vertex independently assignable to I or J. Hence
  e_a = 1+sum c_i 2^(m-1-i)-t,
  H = 2+2 sum c_i 2^(m-1-i)-t.
With k the width of the marked support (last marked index k-1), C=sum_(i<k)c_i2^(k-1-i), the fixed-support total H runs along the exact ray
  H(m)=2+2^(m-k+1) C-t, m>=k.
If k>=2 then t-1>=2^(max(0,k-3)+1), from the endmost pair alone. Thus each fixed t gives finitely many support words and all their arbitrarily long padding rays. When t=1, the support is just 1 and H=1+2^m. The first missing odd surplus in this transitive support sector is 11: two marks would need weight 5, impossible; three marks have least weight 3 (consecutive), then 4 (gaps 1,2), then >=6 (gaps 2,2 or a gap >=3); four marks already contribute at least 6 and in fact 7. Surpluses 1,3,5,7,9 have witnesses 1,11,1001,111,1101. This is a defect gap in this sector, NOT a forbidden ambient H value.

## 4. Replays
Arbitrary W up to order 5: all binary tournament masks and all subsets R, including empty, independent Hamilton subset DP for W and T and for W with arcs reversed. For each subset S nonempty proper, multiply endpoint counts within S ending in R by start counts in W-S starting in R, then sum. Check t=H(W)+K. For every strong instance find W's ordered strong components by transitive closure, check the binary bound, and on shortening delete the singleton suffix-component vertices as prescribed and recompute the two-cover identity on the restricted W.
[
  {
    "m": 1,
    "check": 2,
    "strong": 1,
    "compressed": 0
  },
  {
    "m": 2,
    "check": 8,
    "strong": 4,
    "compressed": 2
  },
  {
    "m": 3,
    "check": 64,
    "strong": 38,
    "compressed": 12
  },
  {
    "m": 4,
    "check": 1024,
    "strong": 728,
    "compressed": 152
  },
  {
    "m": 5,
    "check": 32768,
    "strong": 26704,
    "compressed": 3680
  }
]

Independent transitive-W check, every strong bit mask at m=1..9:
[
  {
    "m": 1,
    "check": 1,
    "max": 1
  },
  {
    "m": 2,
    "check": 2,
    "max": 3
  },
  {
    "m": 3,
    "check": 4,
    "max": 7
  },
  {
    "m": 4,
    "check": 8,
    "max": 15
  },
  {
    "m": 5,
    "check": 16,
    "max": 31
  },
  {
    "m": 6,
    "check": 32,
    "max": 63
  },
  {
    "m": 7,
    "check": 64,
    "max": 127
  },
  {
    "m": 8,
    "check": 128,
    "max": 255
  },
  {
    "m": 9,
    "check": 256,
    "max": 511
  }
]
Exact small support words (written in increasing chain index order; trailing zeros omitted):
{
  "1": [
    "1"
  ],
  "3": [
    "11",
    "101"
  ],
  "5": [
    "1001"
  ],
  "7": [
    "111"
  ],
  "9": [
    "1101",
    "1011",
    "10001"
  ],
  "13": [
    "10101"
  ],
  "15": [
    "1111",
    "11001",
    "10011"
  ]
}

These are exact identities plus finite census controls, not an extrapolation. The general two-port identity suggests extending the compression to a fixed small outdegree of a using several first-hit exit marks; no bound for that sector is claimed.
