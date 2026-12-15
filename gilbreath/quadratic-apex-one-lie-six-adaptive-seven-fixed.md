# Rank-four quadratic apex with one wrong XOR reply

For q=x₁y₁+x₂y₂ on four free binary coordinates, one adversarial wrong answer costs exactly **six adaptive XOR queries**, even when queries may repeat. Six can be achieved with **distinct** queries on every path. The exact fixed-bank price is **seven**. This extends [the clean adaptive bound](https://github.com/eliottcassidy2000/math/blob/7d65084ca294730fbe42973f61490049c4b88bba/research/gilbreath_quadratic_apex_exact_adaptive_xor_price.md): in the clean case, the prices are three and four. The reduction to standard symplectic coordinates is unchanged by a known translation and a constant output offset.

## Explicit six-query policy

1. Read x₁, x₂ and x₁+x₂. If they pass the parity check, the x's are correct: a single wrong reply cannot be an even-weight error on this three-symbol code. If x=0, return zero. Otherwise write L=x₁y₁+x₂y₂, and take a majority of the three reported values for L, L+x₁, L+x₂ after undoing the now-known offsets. All three are distinct linear forms containing a y coordinate, hence are also distinct from the first three.
2. If the parity check fails, the lie has been spent. Read y₁,y₂, both now guaranteed correct. If y=0, return zero. Otherwise query y₁+x₁y₁+x₂y₂, with the two coefficients of x known from the preceding replies, and remove the known additive y₁ term. This probe is distinct from the initial x-only and the two y-only probes.

## Lower bounds

For the adaptive lower bound, enumerate 16 candidate states split into those agreeing with the transcript and those requiring the one lie. A query for bit with positive set P updates the state (A,B) to (A∩P, (B∩P)∪(A\P)) on answer one; use the complement for answer zero. A finite depth is feasible exactly if one of the 15 nonzero XOR probes has feasible children on **both** replies. Stop as soon as the union has only one output value, including the empty union. In the model allowing repeated probes the depth-five search evaluates 2,822 nonterminal states and rejects all choices. Thus it also excludes five distinct probes. This lower bound is computational, while the six-query policy above is explicit.

For the fixed lower bound, every nonzero difference d changes the quadratic at some x because the polar form is nondegenerate. So an adequate linear measurement map must distinguish its zero codeword from the word representing each nonzero d by at least three coordinates. A binary linear [m,4,≥3] code needs m≥7 by the disjoint radius-one balls inequality 16(m+1)≤2^m. A Hamming code realizes seven, using masks 1,2,4,8,11,13,14 on any fixed ordering of the four variables.

## The Gilbreath fixture

The screened 43–107 window in the clean proof has five free bits z, with normalized apex z₁(z₀+z₂)+z₃(z₂+z₄). Its quotient has rank four and one invisible coordinate. The strategy uses only the four quotient coordinates. For the lower bound restrict the five-bit inputs to the four-dimensional complement z₂=0; any probe of the larger space restricts to a probe on the smaller space, possibly a constant or repetition. Constants provide no information and cannot improve the robust optimum. This measures a screened cone, not which seeds consecutive primes realize or whether Gilbreath's wall holds.

```js

function solve(r,rad,e,max=9,repeat=true){
 const n=2*r+rad,N=1<<n, V=(1n<<BigInt(N))-1n;
 const Q=Array(1<<n).fill(0n);let target=0n;
 const par=x=>{let y=0;while(x){x&=x-1;y^=1}return y};
 for(let x=0;x<N;x++){let f=rad?(x>>(2*r))&1:0;for(let j=0;j<r;j++)f^=(x>>j&1)&(x>>(j+r)&1);
 if(f)target|=1n<<BigInt(x);
 for(let k=1;k<Q.length;k++)if(par(x&k))Q[k]|=1n<<BigInt(x);}
 const res=[];
 for(let d=1;d<=max;d++){
 const memo=new Map();let ncall=0;
 function OK(A,U,d){
   let both=A.reduce((x,y)=>x|y,0n);if(!(both&target)||!(both&(V^target)))return true;
   if(d===0)return false;
   const key=(repeat?"":U+",")+d+","+A.join(",");if(memo.has(key))return memo.get(key);
   ncall++;
   function tryq(j){
    const nxt=[[],[]];for(let v=0;v<2;v++){
     const C=v?Q[j]:V^Q[j];for(let l=0;l<=e;l++)nxt[v][l]=(A[l]&C)|(l?(A[l-1]&(V^C)):0n);
    }
    const M=U&( ~(1n<<BigInt(j)) );
    return OK(nxt[0],M,d-1)&&OK(nxt[1],M,d-1);
   }
   for(let j=1;j<Q.length;j++)if((repeat||((U>>BigInt(j))&1n))&&tryq(j)){memo.set(key,true);return true;}
   memo.set(key,false);return false;
 }
 const got=OK([V,...Array(e).fill(0n)],(1n<<BigInt(Q.length))-2n,d);
 res.push([d,ncall,got]);if(got)break;
 }
 return {r,rad,e,repeat,res};
}

console.log(solve(2,0,1,6,true),solve(2,0,1,6,false));
```
