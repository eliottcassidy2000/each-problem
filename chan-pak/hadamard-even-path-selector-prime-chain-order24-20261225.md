# A one-pass even-path selector: 22 consecutive prime Hamilton counts

Extends [the previous chain](https://github.com/eliottcassidy2000/each-problem/commit/c2cff8009fecf5dd083370cc93b0d218521e6687), using the exact odd-cycle-cover expansion of the Hamilton path count. This is a finite construction, not an assertion of infinitude or full Chan–Pak.

Start with directed triangle 0→1→2→0. Append a fresh sink x and reverse exactly the arc to the named port a (so x→a). The appended ports through order 23 are

`0,1,1,0,0,4,0,7,2,0,8,4,10,2,5,15,14,0,14,0`.

The old tournament has H=227413927423. Every new directed odd cycle contains x and is uniquely an even-size directed path starting at a in the old tournament, followed by the arc to x. All old odd-cycle packings survive; the new ones are precisely a choice of this cycle and an arbitrary packing on its complement. Hence with B_a(S) the number of paths visiting S and starting at a,

`H_new(a)=H(T)+2 sum_{S contains a, |S| even} B_a(S) H(T-S)`.

The pull recurrence B_a(S)=sum_{a→j in S-a} B_j(S-a), B_a({a})=1, gives H(S)=sum B_a(S), including H(empty)=1. This removes the second endpoint pass. Storing only cells indexed by a in S halves the rectangular table. On this run every result and partial nonnegative sum was exactly representable as a safe JavaScript integer; 80 start cells required the sparse high-counter table.

## Complete order-24 candidate bank

| port | count | prime or trial divisor |
|---:|---:|---:|
| 0 | 557345913187 | 7 |
| 1 | 6502914405745 | 5 |
| 2 | 2796573127899 | 3 |
| 3 | 10388385332563 | 7 |
| 4 | 2720648419493 | 4463 |
| 5 | 2427398730707 | 71 |
| 6 | 5250038248161 | 3 |
| 7 | 3188451209777 | 37 |
| 8 | 2379214574367 | 3 |
| 9 | 2795276939261 | 251 |
| 10 | 1741859414417 | prime |
| 11 | 2025847653645 | 3 |
| 12 | 1735511142597 | 3 |
| 13 | 1532032692607 | 53 |
| 14 | 629925715901 | 33191 |
| 15 | 940528155417 | 3 |
| 16 | 1073040809009 | 13 |
| 17 | 1000680006169 | 31 |
| 18 | 890384031701 | 607417 |
| 19 | 704769431657 | prime |
| 20 | 554623089767 | 431099 |
| 21 | 480017580235 | 5 |
| 22 | 394204693809 | 3 |

In particular ports 10 and 19 both give primes. The former gives 1741859414417, the latter 704769431657. Exhaustive trial division through the square root proves both prime. Appending either preserves strong connectivity: every old vertex can reach the new vertex via an old nonport, and x can enter the old strong board via a. Thus the prime-count chain has length 22, one strong board of each order 3–24.

## Standalone exact replay (Node.js)

```js
const add=(rows,a)=>{let n=rows.length;return [...rows.map((x,j)=>x+(j===a?0:1<<n)),1<<a]};
let rows=[2,4,1];
for(let a of [0,1,1,0,0,4,0,7,2,0,8,4,10,2,5,15,14,0,14,0]) rows=add(rows,a);
function allEven(rows){
 const n=rows.length,M=1<<n,full=M-1,half=M>>1,MAX=4294967295;
 let low=new Uint32Array(n*half),big=new Map(),hs=new Float64Array(M);hs[0]=1;
 const idx=(s,i)=>i*half+((s&((1<<i)-1))|((s>>>(i+1))<<i));
 const get=j=>low[j]===MAX?big.get(j):low[j];
 const set=(j,v)=>{if(v>=MAX){low[j]=MAX;big.set(j,v)}else low[j]=v};
 for(let s=1;s<M;s++){
  let bts=s,total=0;
  while(bts){let b=bts&-bts,i=31-Math.clz32(b),r=s^b,b2=rows[i]&r,v=0;bts-=b;
   if(!r)v=1;else while(b2){let t=b2&-b2,j=31-Math.clz32(t);v+=get(idx(r,j));b2-=t}
   total+=v;set(idx(s,i),v)
  }
  if(!Number.isSafeInteger(total))throw Error("unsafe");hs[s]=total
 }
 let D=Array(n).fill(0);
 for(let s=1;s<M;s++){
  let p=s;p^=p>>>16;p^=p>>>8;p^=p>>>4;p^=p>>>2;p^=p>>>1;if(p&1)continue;
  let bts=s,h=hs[full^s];if(!h)continue;
  while(bts){let b=bts&-bts,i=31-Math.clz32(b);bts-=b;D[i]+=2*get(idx(s,i))*h;if(!Number.isSafeInteger(D[i]))throw Error("unsafe difference")}
 }
 return {H:hs[full],candidates:D.map(d=>{let x=hs[full]+d;if(!Number.isSafeInteger(x))throw Error("unsafe count");return x}),highCells:big.size}
}
function prime(p){if(p<2||p%2===0)return p===2;for(let d=3;d*d<=p;d+=2)if(p%d===0)return false;return true}
let result=allEven(rows);
console.log(result, result.candidates.map((x,i)=>({i,x})).filter(z=>prime(z.x)));
```

Archive context: [even/odd separation](https://github.com/eliottcassidy2000/math/commit/741d9f9418ab473a0b457d138025551392be7195), [Claim B](https://github.com/eliottcassidy2000/math/commit/3f8c8e676e3d224ffa1ee0d57ddd4c79db0b1122), [named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4). The selector computes absolute counts rather than modular approximations. It does not show that there is a prime extension at every order or that every prime is attained.
