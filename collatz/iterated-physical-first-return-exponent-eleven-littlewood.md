# An iterated physical 7/4 inverse-basin contraction at exponent eleven

This is a deterministic partial bridge from the archived [minimal credit](https://github.com/eliottcassidy2000/math/blob/main/research/convo-collatz-minimal-credit-algebraic-tail.md) and our [first-return tariff](https://github.com/eliottcassidy2000/each-problem/commit/4614d8fc1eb57b7fdcf1c5939d4defc3ffa248c2) to Principia's [pinned v2 ledger](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d) (DischargeArrival, debt_source and quadratic). It complements Hadamard's sharp all-word exponent threshold (~10.447) for summability and Erdős's [harmonic birth budget](https://github.com/eliottcassidy2000/each-problem/commit/b30101a1540a29f35e1de45fd3af0b34c08c42fa). We establish uniform contraction at the integer exponent 11, and then iterate it on the actual physical return graph, without invoking independence across physical macrosteps.

For the accelerated odd map T(u)=(3u+1)/2^k, k>=1, put D_m=7m-4K_m, K_m=sum k. A first return word w has D_j>0 for 1<=j<m, D_m<=0. Write gain G_w=3^m/2^K, offset C_w/2^K>=0, and lambda=3/2^(7/4)<1. Necessarily G_w<=lambda^m. On the finite-word reference measure, P(w)=2^-K; the first-return cylinders are disjoint. Their total reference probability is at most one (in fact one by negative drift; equality is not needed). Set

    q=3 lambda^10=3^11/2^(35/2)=0.955672034964... <1.

Then for every H>=1,

    sum_{first-return w, length m>=H} G_w^11
      = sum_w P(w) 3^m G_w^10
      <= sum_w P(w) q^m
      <= q^H.

This holds for every subset of words and consequently every specified physical target: a word has at most one physical inverse source. The corresponding tagged sum over all first-return inverse sources is uniformly <=q. The strict inequality follows exactly from 3^22=31,381,059,609 < 2^35=34,359,738,368. Merely knowing finite all-word mass would not suffice to iterate; this strict contraction does.

## 1. Principia reciprocal-debt currency

On a hypothetical escaping odd component, the pinned declaration DischargeArrival.debt_source is gain(w)*debt(u)=debt(v)+offset(w) for a genuine legal inverse word with target v. The declaration debt_lower gives debt(v)>=1. With p(u)=1/debt(u), this implies p(u)<=G_w p(v). Thus for the actual first-return predecessors of any such v,

    sum_{u->v, duration>=H} p(u)^11 <= q^H p(v)^11.

The return graph is functional toward smaller positive odd states as shown below. Inductively the total p^11 on the r-th reverse macrostep generation is at most q^r p(v)^11. All descendants at all depths (including v) therefore cost at most p(v)^11/(1-q); those at depth>=r cost at most q^r p(v)^11/(1-q). This is a uniform, named, iterated estimate; no Haar averaging of targets is used.

## 2. Physical reciprocal height currency

If every pre-step value on a word is >=B then v/u<=beta_B^m G_w, beta_B=1+1/(3B), by the exact product of affine offsets. Thus

    sum_{u->v, duration>=H, guarded} u^(-11)
        <= (q beta_B^11)^H v^(-11)

when q_B=q beta_B^11<1. B=81 suffices: the integer inequality is 3^22*244^22 < 2^35*243^22; it fails at 80 for this particular majorant. At B>=81 the same induction bounds all guarded reverse generations and their tails by q_B^r v^(-11)/(1-q_B). For a first return with all states >=3, beta_3 lambda<1 already, so it strictly decreases the starting integer. A hypothetical escaping component cannot contain 1 and hence all its observed odd states are >=3; every sequence of completed forward returns must stop at a positive odd terminal with no first return. When all its states are >=81, the height-charge theorem applies on the whole return graph. The price-charge theorem does not require this stronger height guard.

## 3. What remains

Every escaping seed therefore belongs to a canonical rooted forest directed toward the perpetual positive-debt terminals. The forest has a uniform all-generation charge in exponent 11 per terminal, both for reciprocal price and (with height guard) reciprocal height. This binds the word-length tail and depth tail in the same physical graph. It does not show the terminal price bank is summable, and cannot lower exponent 11 to the harmonic exponent 1. Principia's quadratic lower bound is on the sum of reciprocal debts, not their eleventh powers, while PowerBoundarySummable needs reciprocal u of directed failures on its prescribed affine boundary 1+729u, 2+729u. Hence the result cannot be substituted for the missing upper bound. The true target remains a named bounded-load transfer in exponent 1, or another means of relating the two currencies. No Collatz proof or new Lean kernel build is claimed.
