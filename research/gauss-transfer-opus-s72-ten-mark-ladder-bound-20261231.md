# Opus S72 transfer: uniform approach to the upper Ostrowski rung via ten marked points

Source [opus:2026-07-04:S72](https://github.com/eliottcassidy2000/math/commit/9f112b8) records a lower bound 1/12 for two odd gates on the even ladder {2,4,...,20,22k}. The actual script samples nine k in 1..16, limits odd gates to at most 70, searches floating-point maxima and verifies the selected minimum exactly; it is not an exhaustive all-height certificate. The previous [reviewed S69 all-odd theorem](https://github.com/eliottcassidy2000/proven-conjectures/blob/main/results/lonely-runner/OSTROWSKI-ODD-LADDER-CONFINEMENT.md) supplies the all-order 1/12 bound for this ladder. Here improve it uniformly in k, not by monotonicity of any gate.

**Theorem.** For every odd prime q>=7, k>=1, and positive odd a,b, let S={2,4,...,2(q-1),2qk,a,b}. Then
```
max(1/(q+1), k/(qk+5)) <= M(S) <= 1/q.
```
In particular the q=11 confinement minimum tends to 1/11, uniformly over both gates, with deficit at most 5/[q(qk+5)]. For k>5 the new lower bound is strictly above 1/(q+1). No upper monotonicity of the minimum, general covering reduction, or unrestricted LRC is asserted.

The upper bound is the usual q-point circular pigeonhole for consecutive speeds 1..q-1, with time doubled. The previous S69 theorem proves the first lower bound. Set h=k/(qk+5), D=qk+5, delta=1/(2qD)=h/(2qk).

**At least one gate not a multiple of q.** Choose the ten named times
```
t_j=j/(2q)+delta,
j mod q = -i^(-1) for i=1,...,5,
0<=j<2q.
```
There are two antipodal lifts of each of five nonzero residues. The tail 2qk has phase h. For the core even speeds 2v, the pre-perturbation distance is >=1/q. The only binding runner with its phase decreasing in distance under positive delta is v=i, characterized by vj≡-1 mod q; its loss is at most 5h/(qk). Thus its distance is >=1/q-5h/(qk)=h. The opposite binding runner increases its distance, remaining below 2/q<1/2; every nonbinding runner starts at distance >=2/q and its loss is at most (q-1)h/(qk)<1/q. Hence all ten times pay the even speeds.

For an odd nonmultiple gate, multiplication by it permutes the full grid modulo 2q. Its shifted bad arc of length 2h contains at most four of the regularly spaced 2q marks, since 4qh<4. In particular it kills at most four of the ten chosen times. A multiple gate kills at most one of each of the five antipodal pairs because its speed is odd and h<1/4. The union of the two bad sets has size at most nine. At least one time survives both. Notice the refinement over using all q-1 possible binding runners: five favorable named binding indices suffice.

**Both gates multiples of q.** Write a=qA,b=qB with A<=B odd. Use t=(1-2z)/(2q), with z in I=[h/(2k),5h/(2k)]. The even core phases range between (1-2z)/q and (q-1)(1-2z)/q, which lie in [h,1-h] since 1-2z>=qh and qh<1. The tail norm is >=h because its phase is -2kz modulo 1 and h<=2kz<=5h<=1-h (q>=7). If B<=2k, the left endpoint ensures Az,Bz<=h, so both odd gates are good without shifting. If B>2k, the complement of h<=||Bz||<=1/2-h has open connected components each of length 2h/B. The interval I has length 2h/k, larger than any such component. Select a moderate point there. The B gate is good at both t and t+1/2, while the A gate is good at one of them (odd gate antipodal pair). The even speeds are unchanged by that shift.

**Replay** of the new bound: 40,560 exact tests across prime q=7,11,13,17,19,23, k=1..20, odd test pairs both arbitrary and q-multiple, with 20,180 nonmultiple cases, 7,737 small-B and 12,643 large-B cases. The proof itself handles unbounded k and both gate sizes.

```js
let checks=0,types=[0,0,0];
function good(q,k,a,b,n,d){let D=q*k+5;for(let v of [...Array.from({length:q-1},(_,i)=>2*(i+1)),2*q*k,a,b]){let t=((v*n)%d+d)%d;if(D*Math.min(t,d-t)<k*d)return false}return true}
for(let q of [7,11,13,17,19,23])for(let k=1;k<=20;k++)for(let i=1;i<=25;i+=2)for(let j=i+2;j<=39;j+=2)for(let [a,b]of [[i,j],[q*i,q*j]]){let D=q*k+5,ok=false;if(a%q||b%q){for(let l=1;l<2*q;l++)if(l%q&&Array.from({length:5},(_,z)=>z+1).some(v=>v*l%q===q-1)&&good(q,k,a,b,l*D+1,2*q*D)){ok=true;break}types[0]++}else{let B=Math.max(a,b)/q,z=B;if(B>2*k){for(;z<=5*B;z++){let r=z%(2*D);if(Math.min(r,2*D-r)>=2*k&&Math.min(r,2*D-r)<=D-2*k)break}if(z>5*B)throw Error('no moderate');types[2]++}else types[1]++;let n=D*B-z,d=2*q*D*B;ok=good(q,k,a,b,n,d)||good(q,k,a,b,n+d/2,d)}if(!ok)throw Error([q,k,a,b]);checks++}
console.log({checks,types})
```

Archive lenses: [S72 actual bounded ladder](https://github.com/eliottcassidy2000/math/commit/9f112b8); [unequal Laurent residue gates](https://github.com/eliottcassidy2000/math/commit/9f916b97bf21f6e7eb0d15ab3e7a10f1acb47967) retain the modular inverse labels; [side-aware Collatz gate census](https://github.com/eliottcassidy2000/math/commit/c55b8d3dd673e2660f5cee8fc672e15036d60dd7) keeps the named side rather than bounding both by worst magnitude. The latter distinction is exactly what removes q-1 from the new penalty and replaces it by 5.
