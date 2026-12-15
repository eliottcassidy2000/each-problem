# Every higher ternary weighted wheel reduces to the same six-channel table

Let D=3^a, a≥2. At phase c modulo D, advance by choosing sign ε for the next clock value, updating g←g+ε(c+1) and y←y+g modulo D. Charge one if the arrival label is divisible by 3, and do not charge the initial state. This is the weight corresponding to unit cleanliness. We extend the [six-channel recurrent core](https://github.com/eliottcassidy2000/each-problem/blob/4c6c603abe63846897617a9f176352d2d336a397/gilbreath/ramified-clean-wheel-six-recurrent-channels.md) to the entire weighted endpoint problem.

**Theorem.** For any length n≥2D+15 and all prescribed endpoints and starting phases, including nonunit endpoints, the exact minimum charge equals the charge on wheel 9 with the endpoints and phase reduced. Hence the minimum is at most five overall and at most four for unit endpoints, and both are attained. For wheel 9 itself the same six-channel formula holds already for n≥15 and the whole named matrix is periodic in length with period 18 from there; length 14 is not already periodic. The bound 2D+15 for the higher wheels is a sufficient onset, not a claim of sharpness.

## The fixed table

Lift the phase of wheel 9 to modulo 18. Use anchors A_r=(phase 0,gap 0,label r) for r=1,2,4,5,7,8. With d denoting shortest weighted distance without a prescribed length in this lifted graph, the exact formula is
```
min_r { d(source,A_r) + d(A_r,target) }.
```
Here the target phase is the actual final phase modulo 18. The six channels are necessary: at a specified starting and ending phase take one clean-core state in each channel, matching the entrances to exits by channel. The diagonal charges are zero, and all off-diagonal charges are positive. A single separable term that realizes two diagonal zeros would force the sum of the two corresponding off-diagonal entries to be at most zero, impossible. The replay below verifies the formula on every phase and named endpoint at lengths 15 through 32. It also verifies that an optimal path can visit a recurrent mod-3 core state at each of these lengths. Equality of the complete length-15 and length-33 matrices, at identical ending phases, then propagates by the forward recurrence.

## Why the fixed table lifts

Projection gives the lower bound, because the weight only uses the label modulo 3. Given n≥2D+15, choose n₀ in [15,32] congruent to n mod 18. Then L=n−n₀ is a multiple of 18 and is at least 2D, since 2D is a multiple of 18 and n−2D≥15. Choose an optimal n₀-step word on wheel 9 that visits the mod-3 core. Lift its prefix from the prescribed starting state, and lift its suffix backward from the prescribed ending state, delaying the suffix by L. Inversion of a prescribed sign transition is exact, and the two core states created at the splice coincide modulo 9.

To join them at an arbitrary phase c, the same moment proof as at phase zero works. The available free steps are precisely those with c+i=3j. Use a 2D-step reference word whose second half negates its first half, so it is a return modulo D. A flip in the first half changes g by 6j and changes y−(c+1)g by −18j² modulo D. The first-half free j's run through every residue modulo D/3. Thus the same subset-moment proof joins any two lifted mod-3 core states of the given phase and lane with the same value of y−(c+1)g mod 9. In particular it joins any two that coincide modulo 9. For a length L exceeding 2D, pad with 18-step blocks which preserve the prescribed state modulo 9: take any core word for nine steps and its sign negative for the next nine. Evaluate the pads backward from the prescribed end of the splice, then use the 2D join to their starting state. No charge occurs in the splice. The lifted prefix and suffix have the same charges as their reduced words, proving equality.

No spectrum or defect datum from the upper ternary digits enters the eventual cost, although those digits still select the joining signs. This concerns a single ramified wheel. It does not combine signs across coprime prime tests or produce consecutive primes.

## Replay

```js
const D=9,N=81,INF=200,mod=(x,n)=>(x%n+n)%n,core=(phase,g,y)=>{
 const c=phase%3;g%=3;y%=3;
 return c===0?g===0&&y!==0:c===1?g!==0&&y===3-g:g===0&&y!==0;
};
function bank(c,end){
 let all=new Uint8Array(N*N).fill(INF),hit=all.slice();
 for(let j=0;j<N;j++){all[j*N+j]=0;if(core(c,(j/D)|0,j%D))hit[j*N+j]=0;}
 let res=[[all,hit]];
 for(let n=1;n<=end;n++){let A=new Uint8Array(N*N).fill(INF),B=A.slice();const p=c+n;
 for(let u=0;u<N;u++){let g=(u/D)|0,y=u%D;
 for(const s of[-1,1]){let h=mod(g+s*p,D),v=mod(y+h,D),k=h*D+v,w=+(v%3===0),b=core(p,h,v);
 for(let j=0;j<N;j++){
 const u0=u*N+j,i=k*N+j,a=all[u0]+w,z=(b?all[u0]:hit[u0])+w;
 if(a<A[i])A[i]=a;if(z<B[i])B[i]=z;
 }
 }}
 all=A;hit=B;res.push([A,B]);
 }
 return res;
}
const eq=(x,y)=>x.every((z,i)=>z===y[i]);
function routes(){
 const M=18*N,E=Array.from({length:M},()=>[]),B=Array.from({length:M},()=>[]);
 for(let x=0;x<M;x++){
 const c=(x/N)|0,g=((x%N)/D)|0,y=x%D;
 for(const s of[-1,1]){const h=mod(g+s*(c+1),D),v=mod(y+h,D),t=((c+1)%18)*N+D*h+v,w=+(v%3===0);E[x].push([t,w]);B[t].push([x,w]);}
 }
 function dist(s,G){const d=new Uint8Array(M).fill(INF),q=[s];d[s]=0;while(q.length){const u=q.shift();for(const[v,w]of G[u])if(d[v]>d[u]+w){d[v]=d[u]+w;if(w)q.push(v);else q.unshift(v);}}return d;}
 return [1,2,4,5,7,8].map(u=>[dist(u,B),dist(u,E)]);
}
const R=routes();
let max=0,maxUnits=0,tooEarly=false;
for(let c=0;c<18;c++){
 const t=bank(c%9,33);
 if(!eq(t[15][0],t[33][0]))throw Error("period");
 if(!eq(t[14][0],t[32][0]))tooEarly=true;
 for(let n=15;n<=32;n++) {
  if(!eq(...t[n]))throw Error("no core");
  for(let v=0;v<N;v++)for(let j=0;j<N;j++){
   const expected=Math.min(...R.map(([F,G])=>F[c*N+j]+G[((c+n)%18)*N+v]));
   const z=t[n][0][v*N+j];
   if(expected!==z)throw Error("channel formula");
   max=Math.max(max,z);
   if((j%D)%3&&(v%D)%3)maxUnits=Math.max(maxUnits,z);
  }
 }
}
if(max!==5||maxUnits!==4||!tooEarly)throw Error("base sharpness");

```
