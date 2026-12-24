# S231: exact first-order representation count for the moving-core language

Archive pass 127/5413, chronological index 5276. Source: [S231 bare coverage, proof and complete finite census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session231_overnight_completion_20261109/bare_coverage/PROOF.md). The source establishes absorption of all moving intervals into the one-core binary language; it expressly does not give a density theorem.

**Theorem (representation mass, not distinct targets).** Let C have the marked core of S231 with (h,q,A,G,T,S,E)=(45,1440,878,577,332,25,14). Count normalized binary contexts (prefix empty or starts 1, suffix empty or ends 0) around C whose bare marked-apex tournament has at most X Hamilton paths. Count each context once, not each isomorphism class or distinct value. Then

    M(X) = X log(X)/1440 + O(X).

More generally the same leading constant 1/q holds for any fixed nonempty marked core with A>0 and q-G-h>0, and the identical normalized-context grammar (for strong witnesses additionally require that the core is strong and cut nonempty proper). All logarithms in the final formula are natural. The bounded-set count does NOT imply eventual occupancy of every odd number.

## Proof

Use the exact S231 bare scalar (here k=j=0):

    F(P,R;b)=(qP+A)(2^b-rev_b(R))
       +h(R+1-f(R)-last_b(R))-PG-hf(P)-T
       -(P mod2)S-E c_b(R).

The leading-zero-free prefix has length a (P=0 iff a=0), b is the possibly zero suffix length, and c_b is its first bit for b>0 and 1 for b=0. The singleton marked cover statistic f satisfies 0<=f(V)<=V by the containment of T inside A. For a,b>=1, P ranges from 2^(a-1) through 2^a-1; R ranges over the even b-bit integers. Thus u=P/2^a and v=1-rev_b(R)/2^b independently range over equally spaced grids on [1/2,1]. Direct division gives

    F/(q 2^(a+b)) = u v + O_C(2^(-a)+2^(-b)).

The product of independent continuous uniform variables on [1/2,1] has CDF

    G(t)=0                               (t<=1/4)
         4t log(4t)-4t+1                 (1/4<=t<=1/2)
         1-4(1-t+t log t)                (1/2<=t<=1)
         1                               (t>=1).

Integrate 4 over the corresponding region in the half-unit square. G is globally Lipschitz: its derivative is bounded by 4 log 2. Coupling each mesh point to its interval of length 2^-a or 2^-b makes the mesh product differ from the continuous product by O(2^-a+2^-b). Therefore for each fixed split, uniformly in X, the count is

    2^(m-2) G(X/(q2^m)) + O_C(2^m(2^-a+2^-b)), m=a+b.

Sum over a=1,...,m-1; the two geometric error sums are bounded. Empty-shore cases contribute O(2^m). Consequently all normalized contexts of total length m contribute

    (m-1)2^(m-2)G(X/(q2^m)) + O_C(2^m).

The finite bound on m is essential before summing errors. For b>0 the last unselected singleton gives F>=2^(b-1)(qP+A)+h (S231 proof via T<=A). If a=0 use A>0. For b=0 use F>=A+h-E-T +(q-G-h)P-S. The assumed positive coefficient bounds a. Hence m<=log2(X)+O_C(1), and the total accumulated error is O_C(X).

Set L=floor(log2(X/q)), w=X/(q2^L), 1<=w<2. All m<=L have G=1; m=L+1 has argument w/2, m=L+2 has w/4; all larger G=0. The sum of (m-1)2^(m-2) up through L is (L-2)2^(L-1)+1 (for L>=1). Replace L+O(1) by L in the two endpoint terms at cost O_C(X). Thus

    M(X) = L 2^(L-1) [1+G(w/2)+2G(w/4)] + O_C(X).

The apparently oscillatory dyadic factor cancels identically:

    1+G(w/2)+2G(w/4)=2w log 2.

Hence M(X)=(X/q)L log 2+O_C(X)=X log X/q+O_C(X). QED.

**Corollary:** restricting the interior split to any fixed interval of relative positions a/m in [s,t] inside [0,1] multiplies the leading term by t-s. Indeed the number of splits is (t-s)m+O(1) and the geometric error sums are unchanged. Thus the core is asymptotically uniform in relative position under the height cutoff, even though the count values have nonuniform product-scale laws. This describes the marked representation ensemble, not a distribution on unlabelled tournaments.

## Exact finite checks

Using literal integer f recurrence f(2P+b)=f(P)+b(P+(P mod2)), binary reversal and the source formula, enumerate every interior split for m=8,12,16,18 (1,371,584 contexts), and the complete target-bounded normalized bank at X=10^6,10^7,10^8 using the source's exact upper P bounds. The latter agree with the historical 916,809 representation count at 10^8. The approximant shown below is X log(X/q)/q, differing from the theorem by O(X).

{
  "rows": [
    {
      "m": 8,
      "cnt": [
        2,
        140,
        343,
        448
      ],
      "approx": [
        8,
        173,
        358,
        448
      ]
    },
    {
      "m": 12,
      "cnt": [
        104,
        3821,
        8798,
        11264
      ],
      "approx": [
        212,
        4351,
        8996,
        11264
      ]
    },
    {
      "m": 16,
      "cnt": [
        2887,
        86440,
        193046,
        245760
      ],
      "approx": [
        4617,
        94936,
        196286,
        245760
      ]
    },
    {
      "m": 18,
      "cnt": [
        14022,
        396369,
        876887,
        1114112
      ],
      "approx": [
        20930,
        430375,
        889830,
        1114112
      ]
    }
  ],
  "capRows": [
    {
      "N": 1000000,
      "count": 5970,
      "mmax": 11,
      "leading": 4543.82789263488
    },
    {
      "N": 10000000,
      "count": 75690,
      "mmax": 14,
      "leading": 61428.4531832519
    },
    {
      "N": 100000000,
      "count": 916809,
      "mmax": 18,
      "leading": 774186.27440155
    }
  ],
  "tests": 1371584
}

Reproduce with any integer implementation: enumerate b>=0 until 2^(b-1)A>X-h (b>=1); for b>0 enumerate 0<=P<=floor(((X-h)//2^(b-1)-A)/q), 0<=R<2^b even; for b=0 use floor((X-577+25)/(1440-577-45)) and R=0. Count F<=X. For the per-length table use all a=1..m-1 and normalized P,R as above.

## Dictionary and limitations

S220's fixed split selector, S217's reversal chunk inverse and S231's occupancy absorption separate mass from support. The product CDF is a continuous limit of two disjoint marked binary triangles, while the dyadic phase cancellation is a discrete two-scale identity. Compare the S228 residue bank: uniform modular measures need not occupy every scalar. Compare Hardy's S305 fixed-horizon count: a polynomial prefactor matters, but counting representations is not an existence proof for every integer. Here M(X)/X diverges, so a count budget alone cannot prove sparsity of distinct values. Conversely the finite 907,984 distinct targets through 10^8 do not prove any limiting density. The decisive open task is a collision or scalar placement theorem, rather than a wider interval or more representations. No Chan–Pak completeness claim.
