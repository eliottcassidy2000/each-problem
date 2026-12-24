# A seven-team schedule: exact venue profile and optimal round ordering

Source: [March 14 S102](https://github.com/eliottcassidy2000/math/commit/be5fdb5b29394c6685db352b2c6edf234458312d), which proposed a Paley schedule without defining its optimization criterion. Fix the home-away orientation to Paley(7), and build round r with bye r and pairs {r−d,r+d}, d=1,2,3 (indices mod 7). Every pair appears once since r is their unique midpoint. Each team plays six games, three home and three away, by the regular score in Paley(7).

A break means successive *played* games for the same team have the same venue, ignoring its bye. Among all orders of these seven fixed rounds, the minimum is 12 and maximum 16. The following exact calculation identifies the local control that the total pairwise scores do not show.

Write χ for the quadratic character with χ(0)=0 and use venue sign χ(2(r−x)) for team x in round r (global convention irrelevant). Any two successive rounds share five teams, and exactly two of those have equal signs. Indeed the two-shift character sum is −1: for u≠v the substitution t=(x−u)/(x−v) runs through F₇ minus 1 as x runs through F₇ minus v, and χ((x−u)(x−v))=χ(t). The ordinary adjacent rounds therefore contribute 12. The only possible additional breaks cross the bye of some inner round b. If its neighbors are a and c, it adds precisely one when χ(a−b)=χ(c−b), and otherwise zero. This is exactly whether middle vertex b is a sink or source of that named two-edge path; it is not determined by the pairwise round-overlap counts.

Equal-step round order 0,1,…,6 has no extra breaks, so 12 is sharp without computation. For the upper bound, all five extra breaks would mean the round order is an alternating directed Hamilton path in Paley(7) (arcs alternate sign at each middle vertex). This is ruled out by the finite recurrence below, which also certifies the entire distribution modulo global translation. The order (0,1,3,2,6,4,5) attains 16. Over 720 orders starting at zero the counts for break total 12 through 16 are (54,180,252,180,54). This certifies an optimum for a fixed physical schedule family, not for all seven-team round robins.

```js
const chi=x=>{x=(x%7+7)%7;return x===0?0:[1,2,4].includes(x)?1:-1};
const h=[0,0,0,0,0,0];
function visit(P,U,e){if(P.length===7){h[e]++;return;}
 for(let v=0;v<7;v++)if(!(U>>v&1)){
 const b=P.at(-1),a=P.at(-2);
 visit([...P,v],U|1<<v,e+Number(a!==undefined&&chi(a-b)===chi(v-b)));
 }}
visit([0],1,0);console.log(h);
```

Roots: S70 signed wedges, S89 Paley normalization, S97 balanced Fano incidences. Shannon Nov13 S27's small forbidden charts similarly distinguish local switching equivalence from actual marked realizations. Here the named bye, not the unmarked calendar pair, determines the exceptional contribution.
