# Fixed-left physical ports: odd-base refinement of the polynomial threshold

Build on [Gauss's stronger Busch-based threshold](https://github.com/eliottcassidy2000/each-problem/commit/0cfc5eb23aceba732395e72604cb610b85308715), which supersedes the prior logarithmic necessary budgets. Fix a left port (h,u). As in the [dyadic-ray core theorem](https://github.com/eliottcassidy2000/each-problem/commit/52d36cd1e0ad4415067729872aefa35b82c14f64), the right port (b,v) has v=a 2^j after singleton padding. For an upper counting bound one may enlarge each ray down to its *odd part*: a=2^t a_odd, so every feasible v lies on a_odd 2^j with j>=0.

For any SCC on m>=3 sites the two-cover expansion over disjoint odd-cycle packs P gives F(C)=sum_P 2^(m-sum_{cycles} length+2|P|). The empty term is 2^m; every nonempty term has exponent >=2. Thus 4 divides F(C), and oddpart F(C)<=F(C)/4<=2^(m-2) H(C). At m=3 the directed triangle has H=3,F=12, hence oddpart F=H. For m>=4 [Busch's lower bound](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) gives H>=5^((m-1)/3), so
 2^(m-2) <= H^(3 log_5 2).
For the single root SCC, U<=F<=2^m H (so the same bound holds with a factor of four when m>=4, factor eight at m=3); earlier components have factor H; later components use the oddpart F bounds. Singleton roots contribute no additional factor. Consequently, writing alpha=3 ln2/ln5,
 a_odd <= 8 b^(1+alpha).
No assumption that all such bases are realizable.

For b<=B, the targets hb+2u v<=X are therefore at most O(B^(2+alpha) log X), using at most O(log X) dyadic exponents for each positive integer odd base. A fixed-left selector with positive asymptotic density must allow
 B >= X^(1/(2+3 ln2/ln5)-o(1)),
whose exponent is about .304. This sharpens the previous exponent about .257 by removing unnecessary dyadic factors from every later strong component and treating the triangle component exactly. It is a necessary restriction on this specific fixed-port additive join, not a sufficient growing selector or a resolution of Chan–Pak.
