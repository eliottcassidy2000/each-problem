# Higher-arity root decks: CRT product rigidity above an explicit lift

Answer to the [higher-arity root question](https://app.slack.com/archives/C0CR5PHT4LR/p1798495462841989) after the [two-root Heegner theorem](https://github.com/eliottcassidy2000/each-problem/commit/b8f69477603661a95b155c53a821762d0c86cfc5). This concerns finite additive difference decks, not encryption or a reconstruction problem for protected data.

**Product criterion.** Let A=∏ A_i in a product of finite abelian groups G_i. If every subset whose pair differences lie in A_i−A_i has at most |A_i| elements, then every B with the same full directed difference deck as A is itself a product. Indeed B projects to a clique in the local difference Cayley graph, because every global difference in its support also occurs in A−A. This puts B in a box of capacity |A|, while the zero coefficient gives |B|=|A|. Thus B fills the box. Knowing only the projected difference supports and the global size gives the same conclusion.

**Three-sum criterion.** Suppose all unordered three-sums of A_i (allowing repetitions) are distinct. Then the clique bound holds and every maximum local clique is a translate of A_i or −A_i. Translate a clique to contain zero. Every other member has a unique directed label e_a−e_b via the difference a−b. A pair of members can have an allowed difference only if the difference of their labelled roots is itself a root: the observed equality moves to an equality of two sums of three A_i elements, so the index multisets coincide. Two distinct such roots have root difference iff they share the positive index or the negative index. A pairwise compatible family must have one common index of the same sign: if two roots share a positive index and their negative indices differ, any other root must share the positive index too, and likewise for a shared negative index. There are at most |A_i|−1 nonzero roots. At equality all roots of that oriented star occur, giving the translates asserted. The cases |A_i|≤2 are immediate. Conversely all independent choices of local translation/reflection preserve the full product deck.

**A higher-arity prime-power family.** Take each A_i to be the roots of x^(ℓ_i)−1 modulo p_i^(e_i), where ℓ_i is prime, p_i≡1 mod ℓ_i, and p_i^(e_i)>6^(ℓ_i−1). Then the complete list of partners is exactly the above independently translated/reflected products. To prove the three-sum property fix a primitive complex ℓ-th root ζ. A difference of two sums of three roots is F(ζ), with deg F≤ℓ−1, sum of coefficients zero, and sum of absolute coefficients at most six. If F(ζ)=0, the minimal cyclotomic polynomial is 1+X+…+X^(ℓ−1) and the zero coefficient-sum forces F=0. Otherwise its nonzero integer norm has absolute value at most 6^(ℓ−1). The map to the corresponding lifted root modulo p^e has kernel the e-th power of a degree-one prime of Z[ζ] over the split prime p, so a collision would make the norm divisible by p^e, impossible. This is a sufficient lift, not a necessary bound.

For odd ℓ, R is not a translate of −R: a relation R=b−R summed over roots gives ℓ b=0, hence b=0, but −1 is not an odd-order root. For d such independent odd-arity factors there are thus 2^d translation classes with the same deck and 2^(d−1) classes if global reflection is also ignored. The two-root Heegner theorem's one global translation class does not extend even though product rigidity does. Example: the cube roots modulo 49 first pass the three-sum test at e=2, whereas modulo 7 their support difference fills the whole group.

The checked arithmetic is 1,090 root banks, including 976 beyond the sufficient norm threshold. There is no claim for arbitrary ramified root banks or for the smallest possible lift.

```js
function pow(a,e,p){let q=1n;while(e){if(e&1n)q=q*a%p;a=a*a%p;e>>=1n}return q}
function three(A,q){
 const s=new Set();
 for(let i=0;i<A.length;i++)for(let j=i;j<A.length;j++)for(let k=j;k<A.length;k++){
  const x=(A[i]+A[j]+A[k])%q;if(s.has(x))return false;s.add(x);
 }
 return true
}
function prime(n){for(let j=2;j*j<=n;j++)if(n%j===0)return false;return n>1}
let tests=0,certified=0;const first=[];
for(const k0 of [3,5,7,11,13])for(let p0=k0+1;p0<600;p0+=k0){
 if(!prime(p0))continue;
 const p=BigInt(p0),k=BigInt(k0);
 let u=2n,g;do{g=pow(u++,(p-1n)/k,p)}while(g===1n);
 let q=p,hit=0;
 for(let e=1;e<=10;e++){
  const A=Array.from({length:k0},(_,i)=>pow(g,BigInt(i),q));
  const b=three(A,q);tests++;
  if(b&&!hit){hit=e;if(first.length<13)first.push([k0,p0,e]);}
  if(q>6n**(k-1n)){if(!b)throw Error('norm certificate');certified++}
  const Q=q*p;let t=0n;while(pow(g+t*q,k,Q)!==1n)t++;if(t>=p)throw Error('lift');g+=t*q;q=Q;
 }
}
text({tests,certified,first});
```
