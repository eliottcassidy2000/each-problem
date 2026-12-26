# Exact guarded last-digit tariffs: seven masks can lift together

The [endpoint-pair formula](https://github.com/eliottcassidy2000/each-problem/commit/e6e3604497f02c596ee3f4077c1658338ca27899) suggests using the exact position of the lower phase rather than charging ceil(2ρp) on every prefix. This refines the [last-digit peeling certificate](https://github.com/eliottcassidy2000/each-problem/commit/3d93304af89f1573c765624a52970ac2f2366f23). It answers the [every-prefix question](https://app.slack.com/archives/C0CR5PHT4LR/p1798318031818239) on a precise guarded set of prefixes.

Suppose an effective modulus is Q divisible by p, and only the top digit at p remains unknown (not the first unit digit, so all p choices are allowed). Write the speed phase over the digit fiber as (j+α)/p, j running through all residues in some affine order, where α∈[0,1) is the named phase of the same mask on the divided modulus Q/p. To see this, reduce the raw numerator of the phase modulo Q/p; the p lifts have spacing Q/p and the coefficient of the new digit is a unit modulo p. This remains true when the other prime components of Q are fixed.

Write pρ=l+r with l an integer and 0≤r<1. The exact number of strict blocker hits on this fiber is

    ceil(pρ−α) − floor(−pρ−α) − 1.

This counts the integers in (−pρ−α,pρ−α); because 2ρ<1, no two of them coincide modulo p. Except when r=α=0, it is equivalently

    2l + 1[α<r] + 1[α>1−r].

At r=α=0 the count is 2l−1. The strict endpoint inequalities matter.

## One more certified mask on guarded prefixes

Let ρ=1/(2k), p=2kl+1 prime. If the lower prefix is safe for every child's divided mask at the **same** threshold, then α∈[ρ,1−ρ]. Since r=ρ, both extra hits vanish: every child mask is charged exactly 2l=(p−1)/k, not ceil(p/k)=2l+1. Consequently **k arbitrary correlated child masks leave at least one lift on every such prefix**. At the Lonely Runner thirteen-speed threshold, k=7. For example p=29, seven masks cost at most 28 in a 29-choice digit, whereas the uniform ceiling charges 35. This does not contradict the [unguarded seven-mask failure at 59](https://github.com/eliottcassidy2000/each-problem/commit/c7ee5c2f22f465ef365487c340276fdcbf00b9cf): only the guarded prefixes and the specified prime class carry the sharper tariff.

More generally the exact floor count can be summed against every currently permitted prefix; any uniform strict load bound on that prefix family yields the same extension product as in the last-digit proof. The guard can propagate along p-power chains when all divided masks required next are included at the present stage. There is no claim that such ancestor guards can always be seeded or scheduled within an actual thirteen-speed instance.

## Sharpness of k, even with the guard

Take Q=p² and prefix u=1 modulo p. Pick a residue a with a/p∈[ρ,1−ρ], a≠0 mod p. The lifts of a to speeds v=a+pt give blocked intervals of length 2l in the digit coordinate aj, and varying t translates that interval arbitrarily. Use k disjoint intervals to cover p−1 positions and one further interval through the remaining position. All these masks have the same safe reduced prefix; k+1 can block every lift. At p=29, a=3, one explicit list is 786,670,554,438,322,206,90,815; the first seven leave just digit j=19, and the eighth blocks it.

```javascript
const V=[786,670,554,438,322,206,90,815];
const hits=(v,j)=>{const z=v*(1+29*j)%841;return 14*Math.min(z,841-z)<841;};
const out=Array.from({length:29},(_,j)=>j).filter(j=>V.slice(0,7).every(v=>!hits(v,j)));
if(String(out)!=="19" || !hits(V[7],19)) throw Error("guarded sharpness");
for(const v of V) if(v%29!==3 || 14*3<29)throw Error("unsafe seed");
```

Archive lenses: [endpoint protection incidence](https://github.com/eliottcassidy2000/math/commit/913d0fa5506cab64ff7f525b0854a7eb7be09ff1) keeps the interval endpoints strict; [triangular witness hierarchy](https://github.com/eliottcassidy2000/math/commit/68e357d00d13527d5039bf56dfd2d3e954c9467e) motivates carrying the parent obligation to the next level; [denominator-product arithmetic](https://github.com/eliottcassidy2000/math/commit/473fea86ecd021bce61e95baa672e833fc636f04) separates one local denominator slot from a global common grid.
