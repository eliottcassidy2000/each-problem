# Ternary equal-clock Collatz: exact carry compiler excludes all h≤10, all K

Builds on [the physical short-window exclusion](https://github.com/eliottcassidy2000/each-problem/commit/abd43e80f2bd5ff0f7d92fe2981da33e1cb5a2e4), [Euler's h≤4 proof](https://github.com/eliottcassidy2000/each-problem/commit/19a7bd23290f48fce739c4af1358b32f19d922e8), and the [complete ternary shape reduction](https://github.com/eliottcassidy2000/each-problem/commit/3a4844d6470c6eb8f4228c18a89b7fdb7d16edba).

**Result:** There is no primitive positive accelerated Collatz cycle built from exactly three distinct equal-clock blocks with h≤10 odd steps per block, with NO upper restriction on total valuation K. This is a scope-specific all-K result, not a new general lower bound on Collatz cycle length.

## Exact parameter bank and physical endpoints
Write E=2^K>B=3^h, Q=E²+EB+B², and rotate so N0 is the smallest numerator. Set x=(N1−N0)/2, y=(N2−N0)/2. The full cyclotomic lattice is
    x=Bm+Ek, y=(E+B)m−Bk,
with integers m,k. All genuine block numerators are N=Σ_(i=0)^(h−1) 3^(h−1−i)2^a_i where 0=a0<...<a_(h−1)<K. Thus 0<x,y<E*C_h, C_h=(3^(h−1)−2^(h−1))/2^h (bound the maximal variable sum; a0 cancels). The equality Bx+Ey=mQ gives 1≤m<C_h, and x>0 gives 1−m≤k<C_h. This is a finite bank independent of K.

The full three-block starting point is exactly
    x0=(N0+2Em)/(E−B).
The other block endpoints are x1=x0−2m and x2=x1+2k. In particular the entire spread among the three physical endpoints is <2 C_h: for k≥0 use m,k<C_h, while for k<0, y−x=Em−(E+B)k≥E(m−k) and y−x<E*C_h. Unlike a contraction estimate this does not blow up when E is close to B. The full divisibility condition is simply E−B | N0+2Bm.

## Two-register finite automaton
For each (h,m,k) above, read the three prefix exponent arrays one binary column at a time, starting at original exponent 1. At each column choose any subset of the three rows to emit their next coefficient from 3^(h−2),...,1. Each row emits exactly once per selected bit, in sequence. Keep counts a,b,c of terms already emitted, initialized to 1 as constant terms agree. Start carries X=−Bm,Y=−B(m−k). If current column emits U,V,W in rows 0,1,2 (0 if not emitting), require X+V−U,Y+W−U both even; divide them by 2 to obtain the next carries. After K−1 positions, require a=b=c=h and X=2k,Y=2m. This is exactly the required two integer affine equations, not a relaxation. The clock counter can be capped at floor(log2 B), enforcing E>B.

For fixed h,m,k the reachable graph is finite, since counts are bounded and halving bounds each carry by the maximum of the initial magnitude and the largest coefficient. The only possible directed cycles after the clock cap are zero-emission self-loops at X=Y=0: any emission increases a count, and a nonzero carry cannot return after repeated halving. Compute the backward-live graph from accepting states. **In every bank h≤10 the live graph has no self-loop, hence accepts a finite list of complete words over all K.** For each word reconstruct the exact three N_i and check divisibility by E³−B³ using BigInt, discarding nonpositive or equal differences.

|h|parameter pairs|reachable states (summed)|accepted words before positivity|ordered positive words|live-loop banks|integral closures|
|---:|---:|---:|---:|---:|---:|---:|
|4|2|148|0|0|0|0|
|5|7|1446|0|0|0|0|
|6|15|9301|0|0|0|0|
|7|40|78238|4|2|0|0|
|8|100|531429|9|5|0|0|
|9|222|3293294|26|13|0|0|
|10|495|18592797|89|46|0|0|

The first true cyclotomic candidates occur at h=7, but none close. h≤3 were previously excluded by the window bound (indeed their C_h≤1). The code below is the exact replay, including productive-loop detection and all accepted word checks. Its Number arithmetic for h≤10 is exact integer arithmetic within 2^53; reconstructed numerators and cycle divisibility use BigInt.

```js
function check(h){
const B=3**h,C=(3**(h-1)-2**(h-1))/2**h,L=Math.floor(Math.log2(B)),p=Array.from({length:h},(_,i)=>3**(h-1-i)); let total=0,pairs=0,raw=0,positive=0,zeros=[],loops=[],hits=[];
for(let m=1;m<C;m++)for(let k=1-m;k<C;k++){
 pairs++;let st=[1,1,1,-B*m,-B*(m-k),0],key=s=>s.join(),Q=[st],idx=new Map([[key(st),0]]),rev=[],acc=[];
 for(let z=0;z<Q.length;z++){
  let [a,b,c,x,y,t]=Q[z];if(a===h&&b===h&&c===h&&x===2*k&&y===2*m&&t>=L)acc.push(z);
  for(let j=0;j<8;j++){
   let u=j&1,v=(j>>1)&1,w=(j>>2)&1;if(u&&a===h||v&&b===h||w&&c===h)continue;
   let U=u*(p[a]??0),V=v*(p[b]??0),W=w*(p[c]??0),nx=x+V-U,ny=y+W-U;if(nx%2||ny%2)continue;
   let ns=[a+u,b+v,c+w,nx/2,ny/2,Math.min(t+1,L)],id=key(ns),q=idx.get(id);
   if(q===undefined){q=Q.length;idx.set(id,q);Q.push(ns)} (rev[q]??=[]).push([z,j]);
  }
 }
 total+=Q.length; if(!acc.length)continue;
 let live=new Set(acc),todo=[...acc];for(let i=0;i<todo.length;i++)for(let [a] of rev[todo[i]]??[])if(!live.has(a)){live.add(a);todo.push(a)}
 let self=todo.filter(z=>(rev[z]??[]).some(([a])=>a===z));if(self.length){loops.push([m,k,self.map(z=>Q[z])]);continue;}
 let count=0,pos=0;
 function read(s,W){if(s!==0){for(let [a,j] of rev[s]??[])read(a,[j,...W]);return}
   count++;let K=W.length+1,E=2n**BigInt(K),b=BigInt(B),N=[0,1,2].map(i=>{let x=3n**BigInt(h-1),j=1;for(let l=0;l<W.length;l++)if(W[l]&(1<<i)){x+=3n**BigInt(h-1-j)*2n**BigInt(l+1);j++}if(j!==h)throw Error("degree");return x});
   if(N[0]>=N[1]||N[0]>=N[2]||N[1]===N[2])return;pos++;
   let num=b*b*N[0]+b*E*N[1]+E*E*N[2],den=E**3n-b**3n;if(num%(E*E+b*E+b*b)!==0n)throw Error("marry");let r=num%den;
   if(r===0n)zeros.push({h,K,m,k,word:W,N:N.map(String)});
 }
 for(let a of acc)read(a,[]);raw+=count;positive+=pos;hits.push([m,k,count,pos]);
}
return {h,total,pairs,raw,positive,zeros,loops,hits};
}
for(let h=4;h<=10;h++){let r=check(h);console.log(r);
 if(r.loops.length||r.zeros.length)throw Error("unclosed bank");
}
```

## General fixed-h decision including productive zero gaps
At arbitrary h, a live zero-emission loop is not evidence of a genuine integer cycle. There is an exact third carry that incorporates the remaining E−B factor without bounding K. Write j=(N0+2Bm)/(E−B). Then j equals actual x1 and is a positive odd 3-unit. Its finite upper bound is floor((3^(h−1)+2 C_h E_min+2Bm)/(E_min−B)), with E_min the first power of two greater than B, because the ratio is decreasing in E. For each such j, add carry Z initialized to (3^(h−1)+B(j+2m))/2 (integer because j is odd). On each column require Z+U even and replace Z by (Z+U)/2; the terminal value is j. This is precisely N0+B(j+2m)=jE. Hence the three-carry finite graph recognizes the full affine closure for fixed h. The terminal heights are exactly (j+2m,j,j+2k). Positivity and sorted numerator ordering can be enforced by finite clock thresholds, since m,k,j are fixed and E is monotone. Distinctness follows from x,y>0 and x≠y; the latter cannot fail with E>|k| and m>0. Every accepted word with these positive odd 3-unit endpoints is an actual cycle: the block affine congruences modulo E force all intermediate odd-step divisions (successive prefix conditions by reducing modulo powers of two); the odd endpoint forces the last valuation to be exact. Pair distinctness prevents a repeated one- or two-block cycle, though smaller odd-step period crossing block boundaries may be tested separately.

This yields a complete finite-state method for each fixed number of odd steps per block rather than an arbitrary valuation cutoff, and a genuine new h≥11 obstruction. The unbounded h problem and unrestricted ordinary Collatz convergence remain open.
