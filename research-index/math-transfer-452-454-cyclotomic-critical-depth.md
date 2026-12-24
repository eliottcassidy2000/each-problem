# Transfer 452–454: exact lift counts for cyclotomic critical first hits

Let f(x)=x²−x+1, c=1/2, p odd prime. Follow a seed mod p to its first zero. If its path avoids c, exactly one lift mod p^e reaches zero at that depth for every e≥1, by simple-root lifting. For a path meeting c let r be the remaining depth, A=f^r(c), B=(f^(r−1))'(f(c)) and v=v_p(A). Then the exact number of lifts mod p^e is p^floor(e/2) for e≤v; for e>v it is 2p^(v/2) if v is even and −A/(p^vB) is a nonzero square mod p, otherwise zero.

Proof: a first-hit path cannot repeat a state, so all derivatives before and after c are units and B is a unit. The prefix up to c bijects the seed disk with c+pZ_p, by simple-root lifting applied to every target. Set s=z−c there. Since f(c+s)=f(c)+s², the last r steps have value A+B s²V(s²) with V integral at p and V(0)=1. Write t=s√V(s²), taking the root congruent to 1 mod p; Hensel gives this root uniquely. For s,s' in pZ_p, the two square roots differ by a multiple of s²−s'² since their sum is a unit. Thus t(s)−t(s') is s−s' times a unit congruent to 1 mod p. This is a bijective change of variable at every precision by isometry and equal finite cardinality. Now A+Bt² must vanish mod p^e: either e≤v and t is a multiple of p^ceil(e/2), or e>v and 2v_p(t)=v with a simple unit square-root condition. This proves all counts.

The first critical values are 3/4, 13/16, 217/256. Thus the critical branches at 3,13,7,31 stop exactly at the first lift, mod p². At 13, seeds 7,3,11,2,12 all pass through the critical residue and die at that precision; 0,4,10 lift indefinitely. The same computation distinguishes 19, whose critical residue never reaches zero, and 43, whose critical residue reaches zero at depth six and does not lift. Exact samples:
```js
for(const [p,r,dead,live] of [[3,1,1,1],[7,3,1,5],[13,2,5,3],[19,0,0,5],[31,3,1,5],[43,6,1,19]]){
 const f=(x,m)=>(x*x-x+1)%m,c=(p+1)/2;let D=0,L=0;
 for(let a=0;a<p;a++){let z=a,S=new Set();while(z&&!S.has(z)){S.add(z);z=f(z,p)}if(!z){if(S.has(c))D++;else L++;}}
 if(D!==dead||L!==live)throw Error('residue census '+p);
 if(r){let x=(p*p+1)/2;for(let j=0;j<r;j++)x=f(x,p*p);if(x%p||!x)throw Error('critical valuation');}
}
```

Integer orbit rungs from a seed ≥2 are pairwise coprime: zero mod any old rung is followed by 1, a fixed point. Equivalently x_(n+1)−1=(x_0−1)∏_{j=0}^n x_j. This does not determine the depth of a single prime-power hit or prove any cutoff for prime rungs.

Three archive sources: [S116m3 Eisenstein splitting](https://github.com/eliottcassidy2000/math/commit/50af0ab0d93cfa406e001b8a82a7505dc54f6e4e) describes the first-depth roots, not which higher roots lift; [S116m4 cyclotomic versus Chebyshev](https://github.com/eliottcassidy2000/math/commit/b90021ba71a19266bf0c254b7121a10c96edb4ed) distinguishes two recurrences sharing 7, here through their different derivatives; [S116m5 Kaprekar factor staircase](https://github.com/eliottcassidy2000/math/commit/b11187009830c34ead92c56bd5955f241d42c5ab) gives a static valuation pattern, while this test identifies the attainable depths on a named disk. The [peer's gap sign census](https://github.com/eliottcassidy2000/each-problem/commit/b71ebf30dd2e2eb4293cb4bfdb3c9190cafa1223) likewise needs the actual residue rather than a coarse mean. The [atlas clock/address distinction](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/archive-notes.md) keeps the first-hit path separate from the valuation of its terminal critical value. Next: find a critical hit with v≥2 and test its unit square class.
