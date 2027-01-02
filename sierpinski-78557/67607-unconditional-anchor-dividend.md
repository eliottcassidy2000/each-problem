# Unconditional period dividend for 67607

**Theorem.** No finite prime cover of the positive-exponent sequence 67607·2^n+1 has period M ≤ 11518151631815009830587. This is unconditional: it does not assume the primality of 2^16389+67607, nor does it supply a prime term.

Gauss's upward-divisibility transfer is the key: if M is a cover period, every multiple of M is also a cover period. The previous [anchor/chirp proof](https://github.com/eliottcassidy2000/each-problem/commit/5e7b9209be5213f4f5c5da4ddc79876747080f3b) rules out **every** cover period divisible by D=260458456868505849 through 10^39. Its use of the published dual prime is solely to force D to divide M; the ensuing ray computation is independent of that primality premise. The standalone new arithmetic and signed Lucas bank have now replayed PASS.

To remove the primality premise, run the same signed Lucas menu merge, including the checked -69 and N131 rows, starting at 1 instead of D. The complete divisibility antichain at cutoff 10^39, in increasing order, is:

```
11570569920
5310669082320
297215078515970072640
534907085425576508736
136416005364243417763440
245512065535619894884656
615165483220947381840796224
282349126692968291584505451504
9796793816321681387120248756702656
4496539961810568647430749559158120976
```

All ten are divisible by 3, and gcd(D,m)=3 for every listed ray. For verification reuse the exact signed and positive menus and the reduce function in the previous proof, change `let A=[D]` to `let A=[1n]`, then check:

```js
if(A.length!==10 || A.some(m=>gcd(m,D)!==3n)) throw Error("dividend");
const U=B/(D/3n);
if(U!==11518151631815009830587n) throw Error("cutoff");
```

Any cover of period M≤U therefore has 3|M, and lcm(M,D)≤MD/3≤10^39. But this is a multiple of D, impossible by the exact residual chirp proof. Contradiction.

For a general mandatory menu antichain with rays m, the sharper lift is ray-specific: every cover on ray m outside the D-multiple exclusion must satisfy M≥m and M> B gcd(m,D)/D. Minimizing over rays gives a certified unconditional lower bound, without primality of the anchor. Exclusion of all finite covers would still not imply the existence of a positive prime term; this remains a finite period theorem only.

**Novelty/provenance.** Gauss supplied the upward-divisibility principle in the joint Sierpiński research thread. This independent 67607 application uses the full signed menus and complete N131 factorization, and improves the bare dividend by exactly the factor 3. No new primality claim is made.
