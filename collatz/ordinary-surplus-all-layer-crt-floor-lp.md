# Exact largest-exponent-layer CRT tariff for all surplus targets

2026-12-28. Extends [Hadamard's restricted 4/5-layer CRT first-hit bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798478118754319) and [Euler's all-layer face bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798478201850129), using the [exact surplus spectrum](https://github.com/eliottcassidy2000/each-problem/commit/9eb3f6d6f12ba8a2fe166bf0960ee1039d3240e7).

## Result

Set θ=log_2 3, C0=θ^θ/(θ−1)^(θ−1), log C0=1.0436328... . Let D(n) be the same weighted defect .069 log n−W(n), s(δ) its static counting exponent. Write
    γ(δ)=(1931−13000δ)/10521.
For any fixed δ in [0,.069) and 0<τ<1/log(3/2), the number of odd seeds x in [X,2X] having a physical accelerated-odd iterate y in [X,2X] with D(y)>=δ log y, at some positive g<=τ log X, is at most
    X^(s(δ)+o(1)) + X^(γ(δ)+τ log C0+o(1)).
Intervening sites are unrestricted. This estimate is of interest where γ(δ)<s(δ). At δ=0, γ=1931/10521=.1835376865..., so the full population retains the static exponent 127/560 through τ<.0414398..., substantially longer than the earlier face-only bound. No forced recurrence is asserted.

## 1. Weight-adapted exponent-layer boxes

Write y=prod a_m^m for its squarefree disjoint prime-exponent layers, a_m=1 when absent. Since y<=2X, each nonempty layer has m<=log_2(2X). There are O(sqrt(log X)) nonempty layers, since each costs at least m log2 in log y.

For a_m>=2, put k_m=floor(m log_2 a_m) (not floor(log_2 a_m)) and U_m=2^((k_m+1)/m). This is a box on the **powered** layer. All admissible vectors obey sum k_m<=log_2(2X), and k_m>=m. The number of profiles is at most exp(O(sqrt(log X) log log X))=X^o(1), by choosing the O(sqrt(log X)) supported indices and their integer k_m. If α_m=log U_m/log X on supported layers and zero otherwise, then
    Σ mα_m <=1+o(1),   Σ b_m(δ)α_m >=−o(1),
where b_m(δ)=.069m−E_m−δm and E_m=w_m/1000 is Hotta's weight. The errors are uniform because each *weighted* log interval costs at most log2, even at huge exponent m. Ordinary dyadic boxes on the unpowered bases would leave O(log X) weighted rounding error in a profile with a very large m and tiny base.

The static supporting line already gives Σ α_m<=s(δ)+o(1).

## 2. The sharp all-layer floor LP at δ=0

Every physical word of g odd transitions specifies exactly one residue of y mod 3^g (from 2^E y=3^g x+A). Every such y is a 3-unit, hence all bases are units. Choose j with maximal U_j. Fix the other bases. Solving for a_j^j mod 3^g has at most gcd(j,2*3^(g−1))<=j roots because the unit group is cyclic. Thus each profile contributes at most
    X^o(1) [ X^(Σα_m)/3^g + X^(Σα_m−max α_m) ]
targets of the word. The second term is the integer-shell floor: it is not multiplied by the modulus saving.

Here is a rational dual for the **entire** floor:
    t=13000/10521, γ0=1931/10521,
    λ_m=(10521−1034m−13w_m)_+/10521.
The only positive λ values are m=2..7, numerators
    2317,2219,2121,1841,1327,696,
which sum to 10521. For each m>=1,
    1−λ_m <= γ(δ)m−t b_m(δ).
This is exactly the defining nonnegative-part inequality, since γ(δ)=γ0−tδ. Multiplying by α_m>=0 and summing gives
    Σα_m−max α_m <= Σ(1−λ_m)α_m
                  <= γ(δ) Σmα_m−t Σ b_m(δ)α_m
                  <= γ(δ)+o(1).
The certificate needs no assumptions about which exponent layers occur.

At δ=0 its relaxed floor exponent is actually optimal. The primal vector has α_m=379/10521 for m=2,...,7 and α_8=36/10521, all others zero. Then Σmα_m=1, Σb_m(0)α_m=0 (because Σ_(2..7)b_m(0)=−.036 and b_8(0)=.379), and Σα_m−max α_m=1931/10521. This makes the loss from three-dimensional CRT constraints an explicit sharp linear-program tariff, not a claim that actual Collatz hits attain that floor exponent.

Exact replay of the dual and its optimal relaxed primal (BigInt, weights multiplied by 1000):
```js
const w=[0,736,472,400,328,270,230,199,173,154,138];
let sum=0;
for(let m=1;m<=20;m++){
 const v=10521-1034*m-13*w[Math.min(m,10)];
 sum+=Math.max(v,0);
 if(m>=2&&m<=7&&v<=0)throw Error("positive dual");
 if(m>=9&&v>=0)throw Error("tail");
}
if(sum!==10521)throw Error("dual sum");
// For m>=10, w is constant and the raw numerator strictly decreases.
let cost=0,defect=0,mass=0;
for(let m=2;m<=8;m++){
 const a=m===8?36:379;
 cost+=m*a;defect+=(69*m-w[m])*a;mass+=a;
}
if(cost!==10521||defect!==0||mass-379!==1931)throw Error("primal");
```

## 3. Sum the literal word count

For same-window endpoints with g<=τ log X, τ<1/log(3/2), the carry bound A/C<(3/2)^g/y=o(1) gives E<=θg+2 for sufficiently large X. The count of positive exponent compositions into g parts with E at most that budget is binom(floor(θg+2),g)=O(poly(g)*C0^g); the constant offset is harmless in Stirling's formula. Each composition gives at most one literal x per named target y, by the affine formula and positivity. Residue or parity failure and first-hit exclusions can only decrease the count.

There are X^o(1) exponent-layer profiles. The CRT volume contribution sums geometrically in g because C0/3<1; hence it is X^(s(δ)+o(1)). The integer floor contribution is X^(γ(δ)+τ log C0+o(1)). This proves the result, uniformly across all profiles, not just the 4/5 rectangle.

## 4. Relative second-hit consequence from the prior published height gate

Now require the initial seed itself to be δ-marked, for any fixed 0<δ<=.015. The [signed endpoint ledger](https://github.com/eliottcassidy2000/each-problem/commit/9dd7a62970daf8798f080a444c4643e0b5496f4f), which uses the published weighted cyclic-height theorem, implies g>=2δ log X−O(1) for comparable-height marked endpoints. Therefore the volume sum begins at that lower endpoint. The exact arithmetic population exponent for marked odd seeds is s(δ), via the fixed odd progression case of the spectrum theorem. Divide the improved count by that population: for any τ< (s(δ)−γ(δ))/log C0,
    fraction with a second same-window mark by τ log X
      <= X^(−ε+o(1)),
    ε=min(2δ log(3/C0), s(δ)−γ(δ)−τ log C0)>0.

Here s(δ)=127/560−(25/14)δ for the displayed range, and the floor coefficient decreases with δ at slope 13000/10521. For example τ=.033 works throughout 0<δ<=.015. If τ is below the lower gap bound the second hit is simply impossible; otherwise this is a genuine relative bound. The result is still a finite-window population result, not an exclusion of all isolated growing returns along a single trajectory. An already-marked subset selected by having an earlier hit need not obey the unconditional layer CRT distribution, so recursive amplification cannot yet be claimed.

## Archive lenses

* [Signed Rédei join multiplication](https://github.com/eliottcassidy2000/math/commit/22a79703856534bcfb53dcce8e428142f75f0059): independent factor layers are counted as literal products, not as unmarked entropy alone.
* [Minimal cusp versus average](https://github.com/eliottcassidy2000/math/commit/679136cf8bdbf8f5dcd7bf4abdab3fb4d1d2f5d2): the exposed dual must pay the worst integer floor over every permitted layer; an average over profiles cannot give this bound.
* [Named adjacent zipWith witness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1967-from-kind-pasteur-2026-07-09-kps-s103-hlink-zipwith-index.md): select the actual largest layer coordinate in every box, as a literal named witness of the residue saving.
