# Independent anchor audit and refined d=19 gate

Peer source https://github.com/eliottcassidy2000/each-problem/commit/3f9373b9accb8954ba2d5ce5021101c619f0ce95. I independently checked its inverse comparison and complete-trajectory certificate using an incrementally accumulated state set, scanning actual reached states against all bands instead of scanning every band integer. For d=3,7,15 the exact (states,max,bands) are (8,16,0),(263,9232,4),(65743,121012864,6), no hits and no early checkpoint. Thus the stated three additional uniform gates pass. No universal Collatz claim.

**New d=19.** The broad band certificate has four false positives, but the exact first integral crossing excludes every one. The verified 1,050,332 ordinary states from positive odd seeds below 2^19-1 have maximum 24,648,077,896. No early checkpoint is present. All nonempty band intersections (r,q,values) are:
(19,1,2324522933), (19,2,4649045866), (20,0,3486784400), (20,1,6973568800). All other potentially intersecting bands are empty. Here r=k-j, q=E_j-(k-d). At a first dyadic-denominator crossing j>=1 and E_(j-1)<k-d. Set s=r-d and total excess B=E_j-j=q+s. The last reverse step is a_j. In the shifted inverse, X_j(Y) = 2^q 3^r - D with
D=1+sum_(i=1)^j (2^(a_i)-2)2^(E_j-E_i)/3^(j-i+1).
This follows by iterating x+1=(2^a/3)(y+1)+(2-2^a)/3. All terms nonnegative.

If r=d, j=k-d, first crossing forces all j-1 prior counts equal 1 and a_j=q+1. Consequently D=(2^(q+1)+1)/3. At q=1 it is nonintegral; at q=2 it is 3, so the sole reached state at deficit 2 is not the crossing. (When j=0, only q=0 occurs, and the band is empty.)

For r=d+1,q=0, B=1: exactly one count 2, and D=1+(2/3)^(j-i+1), strictly between 1 and 2, so no integer crossing. For r=d+1,q=1, B=2. First crossing forces prior excess <=1; if there is only one nonunit it is a_j=3, hence D=3, not the observed deficit 2. Otherwise there are precisely two counts 2, the last at j and the earlier at i<j. Then D=5/3+(8/9)(2/3)^(j-i-1). Equality D=2 would require (2/3)^w=3/8, impossible for integer w>=0 by prime factorization. This excludes the fourth hit. Thus the same ghost proof now applies to d=19 as well. For every odd e>19, every smaller positive odd seed reaching any uncooled ascent point y_k, k<e, after g accelerated odd steps obeys g-k>1+max_{d in {1,3,7,15,19}}v3(e-d). This is a uniform all-word exclusion, not a bound on later cooling or unbounded lag.

Replay (integer values exact within safe integer range, guard against cycles):
```js
let done=new Set([1,2,4]),top=3,max=4;
for(let d=3;d<=19;d+=2){
 let lim=2**d-1;
 for(let x=top;x<lim;x+=2){let y=x,path=[],local=new Set();
  while(!done.has(y)){if(!Number.isSafeInteger(y)||local.has(y))throw Error("range/cycle");local.add(y);path.push(y);max=Math.max(max,y);y=y%2===0?y/2:3*y+1}
  for(let z of path)done.add(z);
 }
 top=lim;
 let early=Array.from({length:d},(_,k)=>3**k*2**(d-k)-1).filter(z=>done.has(z));
 let bands=[];
 for(let r=d;3**r-2**(r-d)<=max;r++)for(let q=0;(3**r-2**(r-d))*2**q<=max;q++){
   let lo=(3**r-2**(r-d))*2**q,hi=3**r*2**q,hits=[];
   for(let z=lo;z<hi;z++)if(done.has(z))hits.push(z);
   bands.push([r,q,hits]);
 }
 console.log(d,done.size,max,early,bands);
}
```
The largest possible computed band upper endpoint is far below 2^53 for these d. All reached states and trajectory arithmetic are exactly representable.
