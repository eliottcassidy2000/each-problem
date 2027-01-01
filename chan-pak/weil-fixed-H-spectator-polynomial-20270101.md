# Fixed Hamilton count: exact eventual spectator polynomial
Source: Opus S43, https://github.com/eliottcassidy2000/math/commit/d903060d0a347fdce387e55de55635e57df26550 (actual session and broadcast read). S43 asks for the all-order H spectrum, and reports sample counts for the deletion bottleneck. Use actual SCC carriers rather than decompositions of an abstract conflict graph. AI-assisted.

Let a_s(h) count labeled strong tournaments on s vertices with H=h, for s>=3. Put w_s(h)=a_s(h)/s!. Define A_n(h) as the number of all labeled n-vertex tournaments with H=h. For each fixed positive h,

A_n(h)/n! = sum over ordered lists ((s_1,h_1),...,(s_k,h_k)) with product h_i=h, s_i>=3, c=sum s_i<=n, of binom(n-c+k,k)*product w_(s_i)(h_i).

Include the empty list only when h=1. Proof: SCCs have a unique transitive order, so each Hamilton path is an ordered concatenation of independent paths in SCCs. All remaining n-c SCCs are singletons. There are binom(n-c+k,k) possible placements of the ordered nontrivial components among those singletons, and n!/product s_i! choices of labels per placement; internal choices are a_s(h). No component order is quotiented out.

The cycle-vertex minimum proved in https://github.com/eliottcassidy2000/each-problem/commit/10763e817dcf0465a4af5b334463138714ceb9cb (using Busch 2006, https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf) implies H>=3^(c/3). Hence c<=floor(3 log_3 h). Once n exceeds this cap the normalized answer is an EXACT polynomial in n, not just asymptotic. Its degree is the maximum length of an actually realizable factorization into strong counts; top coefficient is (1/k!) times the sum of positive weights over maximum-length lists. If no list exists the polynomial is zero. The reachable target is therefore decidable by considering at most floor(3 log_3 h) vertices after removing singleton SCCs; brute force has time 2^O((log h)^2), including subset DP for H. This is a uniform quasipolynomial-in-h decision method, not a proof every allowed h is reachable, and not a polynomial-in-bitlength verifier.

Examples: h=3^a, degree a and leading coefficient 1/(3^a a!), since strong H=3 only on a triangle. For a prime h, eventual polynomial is linear if h is realized, and zero otherwise. In particular h=35 has only a strong 7-card contribution, H=7 being impossible. Thus A_n(35)/n!=2(n-6) for n>=7. h=27 for n>=9 gives
(2/3)(n-5)+3(n-6)+(4/3)binom(n-6,2)+(1/27)binom(n-6,3).
Here the first two terms are strong six and seven, then two SCCs (3,9) and three triangles.

Finite complete strong-card register for h<=43 (entries h: labeled count):
{
  "3": {
    "3": 2
  },
  "4": {
    "5": 24
  },
  "5": {
    "9": 240,
    "11": 120,
    "13": 120,
    "15": 64
  },
  "6": {
    "15": 1440,
    "17": 1440,
    "19": 1440,
    "23": 2880,
    "25": 1440,
    "27": 480,
    "29": 2880,
    "31": 1440,
    "33": 2640,
    "37": 3600,
    "41": 720,
    "43": 1440
  },
  "7": {
    "25": 5040,
    "27": 15120,
    "29": 10080,
    "31": 10080,
    "33": 15120,
    "35": 10080,
    "37": 10080,
    "39": 10080,
    "41": 25200,
    "43": 10080
  }
}
The exhaustive enumeration used n=3..7 with first vertex outshore 1..d, fixed d in 1..n-2; enumerate all residual arcs and multiply each by binom(n-1,d). Test strength via both forward and backward reachability, then compute H by endpoint subset DP. 168146 normalized boards, 137897 strong. No larger strong board can contribute: Busch min strong8 =45 and the min increases for n>=8. This register and formula compute exact all-order counts for every h<=43, including the gaps 7 and 21.

S43 bottleneck sample is now structurally classified by https://github.com/eliottcassidy2000/proven-conjectures/commit/a520c1f7d9adb3e46d24d940f18de83233cf30a3 : cycle-rich boards without any good deletion have n=3t and are ordered C3 components. Their labeled count is n!/3^t, H=3^t. For n=9 the literal count is 13440 (the 20 archived samples are not a census); at n=10 good deletion is universal. The exact all-board cycle-rich minimum at n=10 is 45, not the archived sample minimum 75: two triangles plus a strong four-card. There are 1209600 labeled minimizers, from the equality formula in the previous proof.

Scope: exact fixed-target polynomial and finite register, not general Chan–Pak existence. Compare the three-register grammar's composite gates: the polynomial uses the complete strong-card factor bank, not an assumed universal grammar.
