# Exact odd-prime content of repeated primitive two-state seams

Extend the peer [named Smith alignment](https://app.slack.com/archives/C0CR5PHT4LR/p1798677380605899), [dyadic product law](https://github.com/eliottcassidy2000/each-problem/commit/c3740a76c8d4d68e90573de2f0a7ba720d993c96) and [actual terrace transfer](https://github.com/eliottcassidy2000/each-problem/commit/b1f01dc82190b205c59f54379e1e691ff2f8b214).

Let p be odd, B primitive in M_2(Z_p), det delta nonzero, d=v_p(delta)>0, trace tau, t=v_p(tau) possibly infinite. Define u_0=0,u_1=1,u_(n+1)=tau u_n-delta u_(n-1). Then
    B^n=u_n B-delta u_(n-1)I,
    s_n=content valuation of B^n=min(v(u_n),d+v(u_(n-1))),
    Smith exponents (s_n, nd-s_n).
Reason B mod p is nonzero rank one, not scalar, so B,I are linearly independent mod p: no cancellation can increase the minimum of the two coefficient valuations. This exact identity needs no splitting field.

**Unequal slopes d>2t:** v(u_n)=(n-1)t by direct recurrence induction (the trace term has uniquely smaller valuation than determinant term). Hence s_n=(n-1)t. If t=0 there is no content accumulation.

**Equal Newton boundary d=2t:** put g_n=u_n/p^((n-1)t) for n>=1, g_0=0. It obeys a recurrence with unit trace tau/p^t and unit determinant delta/p^(2t). Consecutive g's cannot both vanish mod p by invertibility of the state recurrence. Hence s_n=(n-1)t+min(t,v(g_n)); this is a finite precision decoder for the exceptional boundary.

**Opposite-slope pairing d<2t:** for odd powers s_(2k+1)=kd. For even powers and p>=5,
    s_(2k)= (k-1)d+min(d,t+v_p(k)).
This also holds at p=3 unless 2t=d+1. In the latter exceptional case, use it if 3∤k; if 3|k substitute
    s_(2k)=min(kd,(k-2)d+t+v_3(tau²-3delta)+v_3(k)-1).
All t=+infty cases may be read separately from B²=-delta I and give s_n=d floor(n/2).

Proof of the deep pairing: for finite t, roots alpha,beta of characteristic polynomial both have valuation d/2 (if unequal, trace valuation would be the smaller, contrary to d<2t), and w=alpha/beta satisfies v(w+1)=t-d/2>0, v(w-1)=0. Thus v(u_n)=(n-1)d/2+v(w^n-1). Odd n give exactly (n-1)d/2. Even 2k: v(w²-1)=t-d/2. If the latter is >1/(p-1), the elementary binomial expansion gives v(x^k-1)=v(x-1)+v_p(k) for x=w²: raising to a pth power uniquely minimizes the linear term, and an exponent prime to p preserves valuation. Here t-d/2 >=1/2, so p>=5 always meets the strict guard. At p=3 equality can occur; if 3∤k the prime-to-p assertion holds. If 3|k, first use x³=w^6: its valuation difference from one is >=3/2 by binomial expansion, or infinity if exactly one. Then further powers obey the strict guard. Now u_6=tau(tau²-delta)(tau²-3delta), with v(tau²-delta)=d. This gives v(u_(2k))=(k-3)d+v(u_6)+v_3(k/3), exactly the stated case. Min with d+v(u_(2k-1))=kd proves all even formulas. Odd-power content follows because the preceding even u has valuation at least (k-1)d+t, hence d+v(u_(2k))>=kd. Roots are distinct in this strict Newton region; no analytic continuation of a recurrence asserted.

**Physical witnesses beyond the previously reported d=1 nilpotent:** at p=5, terrace q=254, positive gap r=12 gives d=3,t=2. Mod3125 the (e,f,g) triple is (1231,1947,1839), D=1125, trace=2525; multiplying D by 2^12 does not change its valuation. Thus s_(2k+1)=3k and s_(2k)=3k-1 unless 5|k, when s_(2k)=3k. First twenty exact content checks from integer matrix powers agree. At p=3, q=39,r=27 gives d=5,t=3, v_3(tau²-3delta)=7. The even content is 5k-2 when 3∤k, and 5k when 3|k; odd content 5k. First 24 recurrence checks agree. Neither corridor is 0 or13. This shows both the extra valuation digit at the 5-multiple clock and the exceptional 3-adic cancellation are genuinely attainable in the named terrace, not arbitrary matrix examples. A positive scalar content divides the integer count whenever the whole observed transfer is B^n with integral outside row/column; this is a restricted prime-lane obstruction, not a statement that all prime counts are unreachable.

Archive lenses: [Pascal–Fibonacci synchronization S88](https://github.com/eliottcassidy2000/math/commit/5b67c2f11b9502a362d560e2b1b6edbc6fbe4052) has exact recurrence sublattices, not a universal period-24 law; the [shifted Lucas carry register](https://github.com/eliottcassidy2000/math/commit/155944b3fdc9d9efdab867e2425552650802c68a) retains coefficient precision; [marked determinant windows](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/chan-pak-three-prime-short-window-determinant-transfer.md) distinguish named integer from modular defects. All statements concern primitive two-state repeats, not arbitrary interleaved products or general Chan–Pak.
