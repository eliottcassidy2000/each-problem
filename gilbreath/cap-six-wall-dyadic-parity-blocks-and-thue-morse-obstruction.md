# The cap-six wall's bounded-gap task in dyadic blocks

In the [finite certificate criterion](https://github.com/eliottcassidy2000/math/commit/0b381982b3710c7322128f2e78e84edd1f646a1c), let p_i be the known parity of the divided off-wall seed, and let q_t be the left Pascal diagonal. For an infinite safe cap-six row, a finite positive high-bit coordinate certificate exists exactly when ones in q occur infinitely with bounded gaps. Two equivalent tests and a balanced obstruction clarify what arithmetic would be needed.

## Block and coefficient criteria

Let B=2^k and let P_b=(p_(bB),…,p_(bB+B−1)). Write T_B for the finite binary Pascal transform, using submask sums. Lucas digit splitting gives
```
(q_(bB),…,q_(bB+B−1)) = T_B( XOR of P_a over a ⊆ b ).
```
The symbol ⊆ denotes submask inclusion on binary indices. T_B² is the identity, since on comparable masks the number of intermediate choices is even except on equality. So an aligned block has no odd Pascal time exactly when that vector of raw block XORs is zero. Bounded gaps are equivalent to the existence of a dyadic B such that this vector is nonzero for *every* b: a bound on gaps forbids every sufficiently long zero block, and any zero interval of length 2B−1 contains an aligned B-block.

Equivalently, regard p as a Boolean function of the binary digits of its index. On k digits the ANF coefficient of the monomial labeled by t is exactly q_t (the same submask Möbius inversion). Thus if every aligned B=2^b block has a one, the ANF on k digits has degree at least k−b: use the final aligned block, whose k−b high digits are all one. A fixed degree bound on those Boolean functions is incompatible with the finite-coordinate certificate criterion.

## A safe balanced obstruction

Let p_j be the Thue–Morse bit, the parity of popcount(j). Then q_t=1 exactly at t=1,2,4,8,…, since p is the XOR of individual input digits. Every aligned consecutive pair of raw bits contains exactly one one, and the usual signed generating product gives vanishing moments of orders <k on an aligned raw block of length 2^k. Yet the gaps between odd Pascal times grow without bound.

This parity is compatible with a safe wall: in the divided off-wall row put X_0=0 and X_j=2−p_j for j≥1. Its first fold is binary: X_1=1, and all other neighbors belong to {1,2}. The first left driver is X_0=0, and all later left drivers are at most 1. Thus the original capped row (1,2X_0,2X_1,…) retains its leading one forever. It nevertheless has no finite high-bit certificate **in the supplied-cap-six, fixed-parity model**. In particular, raw parity balance or arbitrarily high dyadic moment cancellation by themselves cannot supply the bounded-gap task. No consecutive-prime realization is claimed.

## Prime-prefix check

On the [first 10,000 and first million primes](https://github.com/eliottcassidy2000/each-problem/blob/e191a1e7eef56032a68ebe0fbff791156b892a36/gilbreath/cap-six-wall-million-prime-prefix-four-witnesses.md), take the verified cap-six rows at depths 56 and 141 respectively, and only count complete aligned blocks in their divided off-wall parity.

| Prime count | zero blocks of length 8 | length 16 | length 32 |
|---:|---:|---:|---:|
| 10,000 | 5 | 0 | 0 |
| 1,000,000 | 470 | 3 | 0 |

The last zero block of size 16 in the larger fixture starts at 895,360. None of the 31,245 complete size-32 blocks is zero. This checks a finite segment and provides no future parity bound or infinite cap.

```js

const pop=x=>{let q=0;while(x){x&=x-1;q^=1}return q;};
function pas(v){v=v.slice();for(let m=1;m<v.length;m*=2)for(let j=0;j<v.length;j++)if(j&m)v[j]^=v[j^m];return v;}
function block(v,B){
 const N=Math.floor(v.length/B);const q=pas(v),out=[],u=v.slice(0,N*B);
 for(let m=B;m<u.length;m*=2)for(let j=0;j<u.length;j++)if(j&m)u[j]^=u[j^m];
 for(let b=0;b<N;b++){
  const w=u.slice(b*B,b*B+B);
  if(b<257){const chk=new Uint8Array(B);for(let a=b;;a=(a-1)&b){for(let j=0;j<B;j++)chk[j]^=v[a*B+j];if(!a)break;}if(chk.some((x,j)=>x!==w[j]))throw Error("direct");}
  const p=pas(w);for(let j=0;j<B;j++)if(p[j]!==q[b*B+j])throw Error([B,b,j]);
  if(!w.some(x=>x))out.push(b*B);
 }
 return {B,blocks:N,zeros:out.length,first:out[0],last:out.at(-1)};
}
function run(n){
 const lim=n===1000000?15485863:104729,S=new Uint8Array(lim+1),P=[];
 for(let x=2;x<=lim;x++)if(!S[x]){P.push(x);for(let k=x*x;k<=lim;k+=x)S[k]=1;}
 let z=new Int32Array(n-1);for(let i=0;i<n-1;i++)z[i]=P[i+1]-P[i];
 let d=1,L=z.length;
 while(z.subarray(1,L).some(x=>x>6)){
 if(z[0]!==1)throw Error("wall");
 for(let i=0;i+1<L;i++)z[i]=Math.abs(z[i]-z[i+1]);L--;d++;}
 const p=Uint8Array.from(z.subarray(1,L),x=>(x>>1)&1);
 return {n,d,blocks:[8,16,32,64].map(B=>block(p,B))};}
const p=Uint8Array.from({length:4096},(_,j)=>pop(j)),q=pas(p);
for(let j=0;j<q.length;j++)if(q[j]!==+(j>0&&(j&(j-1))===0))throw Error(j);

console.log(JSON.stringify([run(10000),run(1000000)],null,2));
```
