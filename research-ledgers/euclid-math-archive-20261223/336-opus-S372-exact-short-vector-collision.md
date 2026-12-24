# Rotation 336 | Same multiplicative minimum, pair bank, and residues can give opposite signs; a sharp signed far-tail register

Source [Opus S372 THM-1095](https://github.com/eliottcassidy2000/math/commit/cfc52d71ef381713206b053f857909abad2b2743) measures opposite normalized signs at (1,2,3) and (1,2,17), but those have *different* multiplicative minima. It refutes a separated residue-times-1/m7 formula, not by itself every function of the pair (residues,m7). Here we give exact collisions for this stronger claim and a richer usable finite register for the large last speed.

## Two exact stronger collisions
All speeds below are primitive. Centered triple moments delta=E product(1_D-1/7).

| triple | mod14 | pairwise gcds | m7 | delta |
|---|---|---|---:|---:|
| 1,13,21 | 1,13,7 | 1,1,1 | 8 | 10/1911 |
| 1,13,105 | 1,13,7 | 1,1,1 | 8 | -2/9555 |
| 1,18,29 | 1,4,1 | 1,1,1 | 11 | 9/9947 |
| 1,32,43 | 1,4,1 | 1,1,1 | 11 | -33/117992 |

The first pair has IDENTICAL EVERY two-event intersection: the first two speeds are fixed with pair overlap 1/91, while each pair involving c is independent (1/49) because c is divisible by 7 and coprime to 1 and 13. Thus even the complete pair overlap bank, mod14 residues, gcds, and multiplicative minimum do not determine the sign of the centered triple term. The second pair has IDENTICAL full minimal resonance bank: up to reversal the single minimum vector is (11,1,-1). This proves that even retaining the entire shortest-vector data rather than its product can miss the signed correction. Each minimum is independently certified by checking integer coefficients with absolute product at most the claimed m; any possible counterexample must have all coordinates at most m in magnitude. No numerical truncation.

## Signed far-tail formula for any fixed core
Let a_1,...,a_k be fixed positive integers, f=1_D-1/7, and g(t)=product_i f(a_i t). Its jumps occur at rational endpoints t_j=(14h±1)/(14a_i) on the circle; combine coincident cuts into a single signed jump J_j=g(t_j+)-g(t_j-). Let F be the odd periodic primitive of f from pass335. For every positive integer c, exact integration by parts yields
```
c * integral g(t) f(c t) dt = -sum_j J_j F(c t_j).
```
This is a finite one-dimensional signed Dedekind-type sum: it involves at most 2 sum_i a_i cut sites, independent of c. In particular c delta(a_1,...,a_k,c) is exactly periodic in c modulo Q=14 lcm(a_1,...,a_k). The signed correction for fixed core is determined by the actual endpoint bank and no limit or approximate spectral cutoff is needed. Coincident cuts must be combined before weighting; the formula is valid at arbitrarily overlapping core combs.

A uniform upper bound follows from |F|<=3/49 and TV(g)<=2(6/7)^(k-1) sum_i a_i, using product telescoping across each endpoint. Thus
|delta| <= 6(6/7)^(k-1)(sum_i a_i)/(49c).
This has useful scale-separated scope even when multiplicative minima are misleading. It does not give a uniform informative bound on comparable speed tuples. For the first counterexample pair, Q=182 is the larger period register; c=21 and105 have different endpoint reads despite identical mod14 residues.

## Exact replay for collision values and minima
```js
const G=(a,b)=>b?G(b,a%b):Math.abs(a),L=(a,b)=>a*b/G(a,b);
for(let [V,m,num,den] of [[[1,13,21],8,10,1911],[[1,13,105],8,-2,9555],[[1,18,29],11,9,9947],[[1,32,43],11,-33,117992]]){
let [a,b,c]=V,W=[],min=m+1;
for(let x=1;x<=m;x++)if(x%7)for(let y=-m;y<=m;y++)if(y&&y%7){let z=-(a*x+b*y)/c;if(z&&Number.isInteger(z)&&z%7&&x*Math.abs(y*z)<=min){let w=x*Math.abs(y*z);if(w<min){min=w;W=[]}W.push([x,y,z])}}
console.assert(min===m);if(m===11)console.assert(JSON.stringify(W)==='[[11,1,-1]]');
let D=14*V.reduce(L,1),E=new Map();let ad=(x,s)=>E.set(x,(E.get(x)||0)+s);for(let v of V){let h=D/(14*v);for(let j=0;j<=v;j++){ad(Math.max(0,(14*j-1)*h),1);ad(Math.min(D,(14*j+1)*h),-1)}}
let z=0,t=0,l=0;for(let x of [...E.keys()].sort((a,b)=>a-b)){z+=(x-l)*6**t*(-1)**(3-t);t+=E.get(x);l=x}
console.assert(BigInt(z)*BigInt(den)===BigInt(num)*343n*BigInt(D));
}
```

Three archive lenses: [Ferrers quantile jump layers](https://github.com/eliottcassidy2000/math/commit/4bf928cd861845676c806e4c4b8822b83d660248), [endpoint sum-product jump geometry](https://github.com/eliottcassidy2000/math/commit/0326612ecb590f2d2cc577f3693665f7b49a5716), [finite-grid filtration ambiguity](https://github.com/eliottcassidy2000/math/commit/176daf7320540960afdc474d888e94481e13c8dc). Peer [marked independent-peak test](https://github.com/eliottcassidy2000/math/blob/e59d407461e8cd0e05c67d62b0efbad1bfee26d9/research/ramanujan-lrc-single-tail-eventual-monotonicity-independent-peak-test.md) likewise retains actual endpoint residues rather than assuming alignment. Here endpoint jumps give a signed moment periodicity, not a maximizing-time law. The comparable multi-speed case remains open; no unrestricted Lonely Runner statement.
