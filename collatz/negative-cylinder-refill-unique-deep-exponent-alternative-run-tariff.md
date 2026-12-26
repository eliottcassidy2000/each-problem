# Negative-cylinder refill: unique exceptional exponent and exact aggregate run tariff

Extension of [Hadamard's finite pressure obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798271210982229?thread_ts=1798068356.969559&cid=C0CR5PHT4LR) and [Parmenides's literal e=3 refill obstruction](https://github.com/eliottcassidy2000/each-problem/commit/6fe06717b089ab08413429f5eeecad05e7647872). This is an actual arithmetic bound on competing inverse choices, not a pressure solution.

For positive odd unit parent w consider inverse odd edge
`
u_e=(2^e w−1)/3, e≥2,
`
when integral. Let h_e=v_3(u_e+1). It equals the number of consecutive e=1 inverse edges possible immediately afterwards: the identity u+1=(2/3)(w+1) for e=1 lowers valuation by one at every step, and exactly until the first valuation zero all intermediate parents are −1 modulo3. Positivity is preserved at these steps. We do not require the terminal after the run to be a unit; imposing that condition can only reduce the admissible bank.

The exact refill equation is
`
h_e = v_3(2^(e−1) w+1)−1.
`
Thus h_e≥h iff 2^(e−1)w≡−1 mod3^(h+1). Since 2 generates the unit group modulo each power 3^k (order 2·3^(k−1), from 4=1+3 and the binomial/LTE induction), this selects exactly one exponent residue class modulo 2·3^h, including at h=0 the usual integrality parity.

## Competing-choice tariff

Fix E≥2 and the bank of eligible e in [2,E]. For every h≥0,
`
#{e≤E: h_e≥h} ≤ 1+floor((E−2)/(2·3^h)).
`
In particular any height h>log_3((E−2)/2) is supplied by at most one named exponent. Choose e_* of maximal h_e in this finite bank (empty bank trivial). All the nonempty threshold sets contain e_*. Summing their counts after removing it gives the exact uniform bound
`
Σ_{e≠e_*} h_e ≤ Σ_{h≥1} floor((E−2)/(2·3^h)) ≤ (E−2)/4.
`
Moreover every remaining h_e≤floor(log_3((E−2)/2)) whenever there are at least two eligible exponents. This bound is independent of how large w is. One exceptional refill can have arbitrarily high valuation (the previous obstruction), but the aggregate **alternative** run supply is only linear in the exponent budget and each alternative run is logarithmically capped. In particular, a branch counting argument should isolate the single deep exponent rather than charge every chosen residue as if it could refill arbitrarily.

## Joint height information

The run itself has exact shifted endpoint
`
v+1=(2/3)^h (u_e+1)=2^(h+1)(2^(e−1)w+1)/3^(h+1),
`
so to supply h integer steps from w we require w in the single class −2^(1−e) mod3^(h+1). At fixed e, in any translated interval of width W the number of positive parents satisfying it is at most 1+floor(W/3^(h+1)); exact integer endpoint restrictions can further reduce this. Thus either keep the named exponent or keep the physical parent, and the long refill options occupy a single sparse rail in the other coordinate. In a two-coordinate rectangle with E exponent span and W parent span, the number of ≥h choices is at most
`
min((E−1)(1+floor(W/3^(h+1))), (# parents)(1+floor((E−2)/(2·3^h)))).
`
No independence between successive refills follows. In particular the single exceptional branch at each parent can move with the parent; this does not prove a uniform potential or subcritical pressure. It makes a natural induced renewal bank: one marked exceptional macro plus all bounded other macros, with the exceptional macro's progression constraint retained.

## Replay

9,824 integral inverse choices at odd unit parents w≤1000 and exponents 2..60; 3,663 depth-window checks. Exact maximal e=1 run, valuation identity and spacing all verified using integers. This is a finite illustration of the proved all-height formulas.

```js
function v3(x){let h=0;while(x%3n===0n){x/=3n;h++}return h}let checks=0,windows=0;for(let w=1;w<=1000;w+=2){if(w%3===0)continue;let a=[];for(let e=2;e<=60;e++){let x=(1n<<BigInt(e))*BigInt(w)-1n;if(x%3n)continue;let u=x/3n,h=v3(u+1n);if(h!==v3((1n<<BigInt(e-1))*BigInt(w)+1n)-1)throw 'identity';if(h>0){let y=u;for(let j=0;j<h;j++){if((2n*y-1n)%3n)throw 'run';y=(2n*y-1n)/3n}if((2n*y-1n)%3n===0n)throw 'maximal'}a.push([e,h]);checks++}for(let k=0;k<=10;k++){let b=a.filter(x=>x[1]>=k),P=2*3**k;if(b.length>1+Math.floor(58/P))throw 'tariff';for(let j=1;j<b.length;j++)if((b[j][0]-b[0][0])%P)throw 'spacing';windows++}}
console.log({checks,windows});
```
