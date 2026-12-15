# Exact first-hot-append verdict from a terminal erasure face

[Ramanujan's ambiguity curve](https://github.com/eliottcassidy2000/math/blob/8bc9b7fae5a9f5d80439660ce4ef82a0b10d6baf/research/ramanujan_gilbreath_terminal_bank_generalized_erasure_weights.md) counts the binary suffix states left by raw terminal erasures. [Fermat's hot-front certificate](https://github.com/eliottcassidy2000/math/blob/cdee6d3394b8ad95902b9cd79968ecd8b410ef91/research/fermat-gilbreath-hot-carry-frontier-certificate-20261215.md) says the first hot incoming value c cools by the endpoint iff the original binary suffix has at least c−1 ones. The connection below counts exactly *which fraction of the affine list cools*, not just its size, for a marked class of erasure masks.

Let original binary suffix width L=2^k. Retain the incoming **parities** for the later raw terminal observations, and suppose the actual integer for the first append, c>1, is known. Take the first L raw terminal parity reports with erasure positions
```
E = {A union S : S ⊆ B},     A ∩ B = empty,
```
where positions are identified with the subsets of the k address bits. This assumes the surviving parity report is consistent. Let x be any consistent original suffix, found by filling the erased terminal replies arbitrarily and inverting the dyadic Pascal transform.

In the dyadic-width case differences of terminal reports satisfy R(w)=X(1+w) mod w^L, so the inverse image of mode j is (1+x)^j, using x here as a polynomial variable. The hidden suffix differences span the inverse images for j∈E. Their span is
```
(1+x)^A · span{ x^S : S ⊆ B },
```
where powers indicated by subsets use the numerical binary address. Indeed (1+x)^(A+S)=(1+x)^A(1+x)^S for disjoint address bits, and the second factors are the unit-triangular zeta basis on the subsets of B. The displayed monomial factors have disjoint supports: for each S⊆B an independent ambiguity flips exactly the block G_S={S union U: U⊆A}. Positions outside these blocks are fully determined.

If h is the total number of baseline ones outside the blocks and w_S the number inside G_S, the exact weight enumerator of possible initial suffixes is therefore
```
q^h · product_{S⊆B} (q^w_S + q^(2^|A|−w_S)).
```
This formula does not depend on which consistent baseline was chosen. Keep only degrees at least c−1 to count the suffixes whose **first hot integer endpoint is binary**. At each degree j the actual endpoint is c−j if j<c−1, and (c+j) mod 2 otherwise. Thus the polynomial gives the whole histogram of that integer endpoint, even though the data to recover the original suffix need only be terminal parities. This uses the known initial suffix being binary, not a claim that the intermediate rows stayed binary: absolute differences always obey the same parity recurrence.

For example, L=8 and erased ages {3,7} yield two blocks of four, independently flippable. One consistent baseline has three ones in one block and one in the other. The weight list has counts 1,2,1 at weights 2,4,6. With first incoming c=5, one possible endpoint is 3 and three are 1. All four parity completions have the same first terminal parity. So a small raw erasure list can contain both actual one-step cooling and actual one-step failure.

Checked the enumerator against all affine completions in 720 small face-and-baseline instances. The affine list is a supplied binary comparison, not a claim all its members are consecutive-prime tapes. Later hot appends need additional integer certificates.
```js
function check(k,A,B,x){const L=1<<k; x &= (1n<<BigInt(L))-1n;const cnt=new Map(),wt=x=>x.toString(2).replace(/0/g,'').length;const cube=[];for(let j=0;j<L;j++)if((j&~B)===0)cube.push(j);let fixed=0;for(let i=0;i<L;i++){if(i&~(A|B))fixed+=x>>BigInt(i)&1n?1:0;else{let v=i&B;cnt.set(v,(cnt.get(v)||0)+Number(x>>BigInt(i)&1n));}}let f=[1n];for(let j=0;j<fixed;j++)f.unshift(0n);let m=2**wt(A);for(const v of cube){let q=Array(f.length+m).fill(0n);for(let i=0;i<f.length;i++){let z=cnt.get(v);q[i+z]+=f[i];q[i+m-z]+=f[i]}f=q;}
let modes=cube.map(j=>{let t=0n;for(let i=0;i<L;i++)if((i&~(j|A))===0)t|=1n<<BigInt(i);return t});let bf=Array(L+1).fill(0n);for(let i=0;i<(1<<modes.length);i++){let y=x;for(let j=0;j<modes.length;j++)if(i>>j&1)y^=modes[j];bf[wt(y)]++;}
for(let i=0;i<=L;i++)if((f[i]??0n)!==bf[i])throw Error('bad');return f.map((q,i)=>q?i+':'+q:null).filter(Boolean).join(' ');}
```
