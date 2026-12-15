# Exact coordinate certificates for the cap-eight to cap-six drop

[Cap-eight extraction by pure-run arms](https://github.com/eliottcassidy2000/math/blob/0cdecce8cb61b6c24f86459088429ae46af7faad/research/gilbreath-linear-top-drop-and-sparse-cap-eight-handoff.md) · [Million-prime cap-six wall with four late witnesses](cap-six-wall-million-prime-prefix-four-witnesses.md).

Supply a cap-eight off-wall row and its parity **after division by two**, so normalized heights lie in [0,4]. For a proposed dropout depth s, price the minimum exact coordinate reads on the actual successful tape that certify absence of 4 at depth s for **all** rows agreeing with the parity and those reads. Odd entries are guaranteed separators, so break into even runs. In each run an output-4 hull consists entirely of 0 or 4 and has odd XOR on Lucas-active leaves. Thus an all-even window of length s+1 is certified in exactly one of these ways (or both):
- read at least one true 2 anywhere in the window, even at a Lucas-inactive site;
- read every Pascal-active site, establishing that they are all 0 or 4 and their scaled XOR is zero.

For necessity, with no read 2, all unobserved entries can be made 0 or 4. If one active site is unread its low-level selector can set the XOR to 1. If all are read and the sum is 1, that same filling violates dropout. Silently ignoring a Lucas-inactive separator is therefore not always optimal.

## Exact optimizer

Choose which actual 2-sites to read. The windows left unhit are contained wholly in a gap between successive chosen separators (use the two exterior sentinels). For every gap, if any of its unhit windows has a true 2 amongst its Pascal-active sites, or odd true active XOR, this gap choice is illegal. Otherwise its needed reads are precisely the union of the active sites of those windows. Gaps are disjoint, so costs add; add one for each selected actual separator. A shortest path through all possible separator vertices and sentinels therefore gives the global optimum. Scanning gap contents directly makes this polynomial for arbitrary s, with optional nonnegative prices substituted for cardinalities, even though an alternative sliding-mask implementation takes O(n2^(s+1)). The shortest-path proof explains how certificate choices in overlapping windows can be reused without losing any obligation.

This is a **top-drop certificate**, not a complete reconstruction of the normalized row at s, and not a certificate of the earlier leading wall. Its reading model cannot choose arbitrary linear probes, and is not the same as verify-only arithmetic work when the entire seed is already supplied.

## First million primes

The first verified cap-eight row is at depth **139**, and the first cap-six row is at **141**, so s=2. Given parity of the divided depth-139 row, **124,511** length-three windows are wholly even; **124,510** are already entirely 0 or 4. They force the read of the union of their endpoint coordinates, **218,039** readings. The only other window starts at off-wall position **982,874** and is (0,2,0); none of those three coordinates are forced by a pure hull. One additional read, of its middle separator, suffices and is necessary. The exact top-drop certificate is therefore **218,040 coordinate reads** in this model. Contrast the four reads for the late-wall certificate *after* the verified cap-six row and its parity are supplied. The expensive certificate is about the intermediate global cap, not the wall alone.

The program checks the actual leading entries through depth 141, and evaluates this certificate on its cap-eight seed. No uniform cap on the infinite prime wall follows.

```js
const GOALS=[1000000],L=15485863,B=new Uint8Array(L+1),P=[];
for(let x=2;x<=L;x++)if(!B[x]){P.push(x);for(let j=x*x;j<=L;j+=x)B[j]=1}
function run(n){
 let a=new Uint16Array(n-1);for(let i=0;i<n-1;i++)a[i]=P[i+1]-P[i];
 let len=a.length,t=1,H,cap8=-1,X;
 for(;;){if(a[0]!==1)throw Error('early wall '+t);H=0;for(let j=1;j<len;j++)H=Math.max(H,a[j]);if(H<=8&&cap8<0){cap8=t;X=Uint8Array.from(a.subarray(1,len),v=>v/2);}
 if(H<=6)break;
 for(let i=0;i+1<len;i++)a[i]=Math.abs(a[i]-a[i+1]);len--;t++;}
 const s=t-cap8;if(s===0)return {n,cap8,t,min:0};if(s>19)throw Error('size '+s);
 const M=1<<s,full=2*M-1, W=1e8;
 let nrun=0,nwin=0,pureWitness=0,min=0,longest=0,pin=0;const need=new Uint8Array(X.length),mixed=[];
 for(let j=0;j<X.length;){if(X[j]&1){j++;continue}let i=j;while(j<X.length&&!(X[j]&1))j++;let b=j-i;if(b<=s)continue;
  nrun++;nwin+=b-s;longest=Math.max(longest,b);
  const a0=new Int32Array(M).fill(W),b0=new Int32Array(M);a0[0]=0;let A=a0,B=b0,u=0,v=0,ptr=0;
  for(let k=i;k<j;k++){u=((u<<1)|+(X[k]===2))&full;v=((v<<1)|+(X[k]===4))&full;
   B.fill(W);const live=k-i>=s;const canParity=!live||!(u&lucas(s))&&parity(v&lucas(s))===0;
   if(live&&!(u)){pureWitness++;for(let j=s;;j=(j-1)&s){need[k-j]=1;if(!j)break;}}else if(live)mixed.push({start:k-s,x:Array.from(X.slice(k-s,k+1))});
   for(let h=0;h<M;h++)if(A[h]<W)for(let x=0;x<2;x++){let w=h*2+x;
     if(live&&!(w&u)&&!(canParity&&((w&lucas(s))===lucas(s))))continue;
     let m=w&(M-1);B[m]=Math.min(B[m],A[h]+x);}
   [A,B]=[B,A];
  }
  let m=Math.min(...A);if(m>=W)throw Error('bad run');min+=m;
 }
 return {n,cap8,t,s,nrun,nwin,pureWitness,min,longest,forced:need.reduce((a,b)=>a+b,0),mixed:mixed.map(o=>({...o,forced:Array.from(need.slice(o.start,o.start+s+1))}))};
}
function lucas(s){let m=0;for(let j=s;;j=(j-1)&s){m|=1<<j;if(!j)break;}return m;}
function parity(x){let a=0;for(;x;x&=x-1)a^=1;return a;}
for(const n of GOALS)console.log(run(n));

```

An independent small-case shortest-path replay matched exhaustive coordinate subsets in 8,000 deterministic capped examples.

```js
function opt(a,d){
 const S=[];for(let j=d;;j=(j-1)&d){S.push(j);if(!j)break;}
 function run(a){const n=a.length;if(n<=d)return 0;
  const sep=[-1];for(let i=0;i<n;i++)if(a[i]===2)sep.push(i);sep.push(n);
  const good=Array.from({length:n-d},(_,i)=>S.every(j=>a[i+j]!==2)&&S.reduce((s,j)=>s^(a[i+j]===4),0)===0);
  const D=Array(sep.length).fill(Infinity);D[0]=0;
  for(let j=1;j<sep.length;j++)for(let i=0;i<j;i++){
    let needed=new Set(),ok=true;
    for(let k=sep[i]+1;k+d<sep[j];k++){if(!good[k]){ok=false;break;}for(const v of S)needed.add(k+v)}
    if(ok)D[j]=Math.min(D[j],D[i]+needed.size+(sep[j]<n));
  }
  return D.at(-1);
 }
 let answer=0;for(let i=0;i<a.length;){if(a[i]&1){i++;continue;}let j=i;while(j<a.length&&!(a[j]&1))j++;answer+=run(a.slice(i,j));i=j;}return answer;
}
const pop=x=>{let z=0;for(;x;x&=x-1)z++;return z;};
function brute(a,d){
 let S=[];for(let j=d;;j=(j-1)&d){S.push(j);if(!j)break;}
 let best=Infinity;
 for(let b=0;b<2**a.length;b++){if(pop(b)>=best)continue;let all=true;
 for(let i=0;i+d<a.length;i++){if(a.slice(i,i+d+1).some((x,j)=>(x&1)||x===2&&(b>>(i+j)&1)))continue;
 if(S.some(j=>!(b>>(i+j)&1))||S.reduce((w,j)=>w^(a[i+j]===4),0)){all=false;break;}}
 if(all)best=pop(b);}
 return best;
}
let state=32987;const R=n=>(state=(Math.imul(state,1664525)+1013904223)>>>0,(state>>>8)%n);
for(let i=0;i<8000;i++){let n=1+R(10),d=1+R(11),a=Array.from({length:n},()=>R(5));if(opt(a,d)!==brute(a,d))throw Error(JSON.stringify({a,d}));}
console.log("8000 exact certificate costs matched");
```
