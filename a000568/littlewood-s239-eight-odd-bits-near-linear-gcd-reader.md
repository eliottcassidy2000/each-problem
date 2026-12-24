# S239: eight normalized odd-order bits, near-linear marked gcd reader

Archive pass 139/5413, index 5288. Source [THM-5098 precision cutoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session239_sequence_engines_20261110/precision/PROOF.md). Credit prior [four-bit congruences](https://github.com/eliottcassidy2000/math/blob/2632cd1e6f181c1851a2b52632dce6efa65edf46/research/hadamard-a000568-third-normalized-bit-coprime-triples.md) and Cauchy's separate even-order seventh-bit paired reader. Here the complete odd normalized residue modulo 256 collapses to three marked triple lanes, one lower-order coprime-triple read, and explicit single terms. A direct CRT sieve evaluates those lanes in n^(1+o(1)) arithmetic operations, removing a dimension from the old O(n²) triple enumeration. This is polynomial in numeric n, NOT in log n, and not total spectrum support.

For odd n>=7 let U_n=A000568(n)/2^((n-1)/2). Define V_g(n) as the sum of (abc)^-1 over unordered distinct positive odd a<b<c, a+b+c=n, whose three pair gcds are (1,1,1) if g=1, or exactly one g and the other two1 if g=3 or5. Inverses are taken mod 2^t as required by coefficient below. Write C(s) for the UNWEIGHTED count of pairwise coprime distinct odd triples summing to s.

**Theorem (all odd n>=7):**

    U_n = n^-1 + 2(n-2)^-1
        + 8[3 does not divide n] (9(n-6))^-1
        + 32[n>=11, 5 does not divide n] (25(n-10))^-1
        + 128[3 divides n] + 128[n>=15, 7 does not divide n]
        + 32(3(n-4))^-1 + 128 C(n-2)
        + 4 V_1(n) + 16 V_3(n) + 64 V_5(n)          (mod 256).

For n=1,3,5 the direct normalized values are 1,1,3. All indicators multiply terms only in their stated scopes. Modulo128 the two 128 seams and C(n-2) vanish; the first five bits reduce further as in the earlier archive. The selected-gcd edge is *one marked pair*, not a condition that a single length is prime.

## 1. Exhaust the contributing cycle strata

Use S239 normalization for a partition of n into odd lengths: contribution 2^delta/z_odd, delta=sum over pairs gcd−(r−1)/2−sum_v v2(m_v!). The lower bound L(r) discards r>=7 even at precision8.

For r=1 the term is n^-1. For three distinct lengths delta=G−1, G=sum three odd gcds, so delta<8 iff G=3,5,7. These are exactly the displayed V_1,V_3,V_5 patterns: two gcd3 would force all three parts divisible by3 and G>=9. For two equal lengths x,x,y with y!=x, delta=x+2gcd(x,y)-2. Surviving cases are x=1 (delta1), x=3 gcd1 (delta3), x=5 gcd1 (delta5), x=3 gcd3 (delta7), and x=7 gcd1 (delta7). The x=3 gcd3 case has n>=15 and 3|n; at n=9, the all-equal triple 3,3,3 also has delta7 and contributes128, so the combined term is exactly128[3|n] for n>=7. All other equal triples vanish.

For five cycles G>=10 is even and multiplicity factorial valuation v<=3. A contribution with delta=G−2−v<8 requires either G=10 and v>=1, or G=12 and v=3. The latter is impossible: v=3 means four or five equal lengths and any repeated length greater than1 forces at least six pairs with gcd>=3, while four ones and an odd remaining length have G=10. When G=10 all pair gcds are1, so only length1 can be repeated. The patterns are:
- (1,1,1,1,n-4): delta5, odd centralizer=3(n-4) for n>=7.
- (1,1,1,a,b) with 1<a<b odd coprime: delta7.
- (1,1,a,b,c) with distinct pairwise coprime odd lengths all >1: delta7.

The last two families jointly count C(n−2): if a coprime distinct triple of sum n−2 contains1, use the first of these last two patterns; otherwise use the other. Each contributes exactly128 mod256 regardless of its odd denominator. This cancellation is the higher-order three-to-five-cycle dictionary. The r=5 all-ones case n=5 is why the main formula is restricted to n>=7. No other strata survive.

## 2. Near-linear exact gcd reader

For a fixed n, choose a odd with a<n/3. Put S=n-a; b ranges over a<b<S/2 and is odd, c=S-b. For each prescribed triple of gcds (g_ab,g_ac,g_bc), each prime p dividing aS or any prescribed gcd must satisfy

    min(v_p(a),v_p(b)) = v_p(g_ab),
    min(v_p(a),v_p(S-b)) = v_p(g_ac),
    min(v_p(S),v_p(b)) = v_p(g_bc).

The third condition uses gcd(b,S-b)=gcd(b,S). No other primes can constrain any pair gcd. Ignore p=2 except for requiring b odd. For odd p and a condition min(L,v_p(z))=e, reject if e>L; otherwise use the exact indicator

    1[p^e | z] - [e<L] 1[p^(e+1) | z].

Here z is b or S-b. Expand the product of the at most three two-term indicators at each prime, producing at most eight signed local residue constraints. Each local conjunction either conflicts or is a single residue class modulo the largest prescribed p-power, since all powers are nested. Merge constraints of different primes by CRT. Thus for this fixed a, the complete marked gcd predicate is a signed sum of at most 8^omega(aS*g_ab*g_ac*g_bc) arithmetic progressions for b. The construction works also when a prescribed gcd is impossible.

To compute a weighted V_g modulo 2^t, refine each progression by b modulo2^t (odd classes only); the inverse weight (a b (S-b))^-1 mod2^t is constant on that refinement. Count admissible b by two floor divisions, multiply by its weight and sign, and sum. For C use just unweighted t=1. To obtain the V_3,V_5 lanes use the three mutually exclusive placements of the exceptional pair. These are a fixed number of calls (V_1 needs t=6,V_3 t=4,V_5 t=2,C mod2). The procedure returns the exact residue, not just an estimate.

Use a smallest-prime-factor sieve up to n, so each a,S factorization takes O(log n) operations. Each CRT step uses extended Euclid on O(log n)-bit integers: the local moduli do not exceed p times the largest power in a or S, hence their product is at most polynomial in n (all prescribed gcds are bounded constants). Since aS<=n² and omega(M)=O(log M/loglog M), the 8^omega bound is n^o(1). For a<n/3 and a fixed residue modulus up to 64, this gives n^(1+o(1)) elementary integer operations and O(n) sieve memory, with polylog overhead for bit arithmetic. The omega estimate follows elementarily because t distinct primes have product at least t!, with log t! >=c t log t. The same reader works for any fixed prescribed gcd triple and fixed odd-length weight depending on residues mod a fixed 2-power. It does not require enumerating all O(n²) triples or factoring the huge A000568 output.

## 3. Controls

Independent direct enumeration of all sorted odd partitions of cycle counts1,3,5 through n=151 verifies the new 8-bit formula at 73 odd n>=7, 253,409 partitions. Larger selected outputs:

{
  "tests": 73,
  "parts": 253409,
  "big": [
    {
      "n": 201,
      "U": 67
    },
    {
      "n": 301,
      "U": 223
    },
    {
      "n": 501,
      "U": 147
    },
    {
      "n": 1001,
      "U": 11
    },
    {
      "n": 2001,
      "U": 215
    }
  ]
}

The CRT expansion was independently evaluated against each of the seven direct marked-triple lanes for 55 odd n (5..103,201,301,501,1001,2001), using low moduli corresponding to precision7. All 385 weighted comparisons agree; the additional bit follows by the identical fixed-residue refinement and the above precision8 partition check. CRT modular arithmetic is exact. Larger values are low-bit residues only, not whole-count computations.

{
  "checks": 385,
  "rows": [
    {
      "n": 101,
      "U": 3
    },
    {
      "n": 103,
      "U": 81
    },
    {
      "n": 201,
      "U": 67
    },
    {
      "n": 301,
      "U": 95
    },
    {
      "n": 501,
      "U": 19
    },
    {
      "n": 1001,
      "U": 11
    },
    {
      "n": 2001,
      "U": 87
    }
  ]
}

For literal pseudocode, loop over fixed a, factor a and S with precomputed smallest factors, expand each of the three local min tests, CRT-merge compatible classes with signed coefficients, then further CRT-intersect each term with every odd class modulo 2^t. For b interval integer endpoints L=a+1,H=floor((S-1)/2), count class r mod q by floor((H-r)/q)-floor((L-1-r)/q). Sum count*weight*sign. This procedure is independently reproducible without using the partition enumerator.

## Dictionary

S239 precision cutoff, S149 binary digit read, S237 exact CRT kernel, S234 acyclic-orientation support: the first higher simplex stratum (five cycles) collapses back to one triangle statistic after the marked singleton pair is removed. This is a rigorous three-to-five recursion rather than just a numerical match. Parmenides's r13 cycle-character tier and Cauchy's marked-gcd four-cycle reader are complementary even-order examples where the needed relation is a named edge, not a generic count. No closed form for all odd-order A000568 terms, no claim of fastest-known general enumeration, no path-count coverage implication.
