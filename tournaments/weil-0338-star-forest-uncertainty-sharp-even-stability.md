# Star-forest uncertainty: sharp determinant stability at every even order

Transfer 338/5415, source [S138](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session138_stability_and_actual_contexts_20261102/SYNTHESIS.md). Inherited graph rounding theorem, new component-order certificate and sharp extension below. No general n=10..1499 claim.

Let A be a weighted tournament, H its weighted Hamilton path count, Delta=H-det(I+A)-|det A|, q_e=A_ij A_ji, V=sum q_e, B=E Delta(T) for independent binary rounding T. Suppose the uncertainty graph is a disjoint union of stars K_{1,d_i}, d_i>=1, and z isolated vertices. Define
```
v_i = sum of q over star i
r_i = (2^d_i+1)/2^(d_i+1)
w_i = 1-r_i
W = sum w_i
P = product r_i
n = z+sum(d_i+1).
```
Assume n>=3 and V>0.

**Theorem.** Delta >= B + V(1-P-[z=0]2^(-n))/W. More strongly, an exact best consecutive-component rounding certificate is obtained by trying each first star, then sorting the remaining stars by increasing v_i/w_i. If n is even, or if n is odd and z>=1, Delta >= B + kappa_n V, where r=floor(n/2) and
```
kappa_n = (4/r)(1-(3/4)^r-[2|n](1/4)^r).
```
This is sharp on this class. At n>=4, positive-variance equality in the unreserved inequality requires the maximal ordinal family of fair pairs and (at odd order) one singleton. In particular, permitting arbitrarily large uncertain stars does not lower the exact even-order constant.

## Proof
Use S138's graph rounding inequality Delta >= B+sum q_e mu(J_e), where J_e is the still-uncertain graph with both endpoints of e removed, and mu(J)=2^(1-|J|) min(i_even,i_odd). For a star with d leaves its independence polynomial is (1+x)^d+x. At x=1 and -1 its values are 2^d+1 and -1. After deleting both endpoints of any edge, the d-1 remaining vertices are isolated. Round one entire star at a time. Within a star all edge corrections are identical, regardless of internal order: the deleted endpoints touch every edge of its own star. Previously rounded stars are isolated. Thus for order pi the exact graph certificate is
```
F(pi) = sum_j v_pi(j) product_{k>j} r_pi(k)
        - [z=0 and d_pi(1)=1] v_pi(1) 2^(-(n-2)).
```
The only possible parity term is at the very first star, if it is an isolated edge and there were no original isolated vertices. Once there is any isolated vertex in a remainder, its even and odd independent-set counts coincide. If there is none, the absolute signed independent-set sum is 1.

For fixed first star, swapping adjacent later stars i,j changes their two contributions, omitting the common positive suffix product, by v_j w_i-v_i w_j. Hence increasingly sorted v_i/w_i maximizes the sum, giving the exact best *consecutive-component* schedule, not an optimum over arbitrary edge interleavings.

Now choose the increasing schedule on all stars. Its coefficients c_j=product_{k>j}r_pi(k) increase with j, and sum w_pi(j)c_j=1-P telescopes. Weighted Chebyshev with weights w_i yields sum v_i c_i >= V(1-P)/W. If the parity term occurs, the first ratio is at most V/W, and w_first=1/4. Its cost is at most 2^(-n)V/W. This proves the first theorem.

## Sharp constant comparison
Each w_i = 1/2-2^(-d_i-1) is at least 1/4 and at most (d_i+1)/8. The latter is equality for d=1 and d=2 and immediate for d>=3. Since log(1-w)/w strictly decreases for w in (0,1),
```
P <= (3/4)^(4W),   W <= (n-z)/8.
```
For z>=1 the coefficient f(W)=(1-(3/4)^(4W))/W decreases strictly, so the odd order comparison follows from W<=(n-1)/8 (even order with z>=1 is stronger than needed). For z=0 and n even >=6, use g(W)=(1-exp(-cW)-2^(-n))/W, c=4 log(4/3). Its derivative has sign (1+cW)exp(-cW)-1+2^(-n), strictly negative on W>=1/4: at W=1/4, (3/4)(1+log(4/3))<63/64. For the last inequality log(4/3)<5/16, obtained from the alternating series through its cubic term, 1/3-1/18+1/81<5/16. Thus g(W)>=g(n/8)=kappa_n. At n=4 the sharp coefficient follows from the inherited exact low-order theorem (the first bound also holds there). Equality is strict when any genuinely uncertain star has >=2 edges, since log(1-w)/w is strictly decreasing. Once support is a matching, use S138's exact matching-support equality theorem. The same argument proves odd order equality with an isolate. n=3 is the inherited exception.

## Replay
Exact integer controls: 3936 sorted-star certificate comparisons over integer partitions of orders 3..14 and 8 deterministic variance vectors per support; independent subset enumeration of 2063 remainder graphs (counting independent sets by parity directly). In addition, 685 literal weighted tournament checks through n=11: p in {1/4,1/2,3/4} on stars, arbitrary binary elsewhere; weighted Hamilton numerator computed by subset-ending DP, determinants by integer Bareiss elimination with matrix 4A; compare Delta/V to kappa_n by integer cross multiplication. These are controls; all-order result uses the proof above.

Reproducible core certificate verifier (JS):
```js
function test(ds,z,vs) {
  const n=z+ds.reduce((s,d)=>s+d+1,0), D=2n**BigInt(n);
  const w=ds.map(d=>D/2n-D/(2n**BigInt(d+1)));
  const W=w.reduce((a,b)=>a+b,0n), V=vs.reduce((a,b)=>a+b,0n);
  const ix=ds.map((_,i)=>i).sort((i,j)=>vs[i]*w[j]<vs[j]*w[i]?-1:vs[i]*w[j]>vs[j]*w[i]?1:0);
  let F=0n, remaining=n-z;
  for(let j=0;j<ix.length;j++){
    const i=ix[j]; remaining-=ds[i]+1;
    const P=ix.slice(j+1).reduce((a,k)=>a*(2n**BigInt(ds[k])+1n),1n);
    F+=vs[i]*(P*D/(2n**BigInt(remaining))-(j===0&&z===0&&ds[i]===1?4n:0n));
  }
  const P=ds.reduce((a,d)=>a*(2n**BigInt(d)+1n),2n**BigInt(z));
  if(F*W<V*(D-P-(z===0?1n:0n))*D)throw Error("certificate");
  if(n%2===0||z){const r=BigInt(n>>1), den=r*4n**r,num=4n*(4n**r-3n**r-(n%2===0?1n:0n));
    if((D-P-(z===0?1n:0n))*den<num*W)throw Error("sharp");}
}
function scan(ds,left,d){if(ds.length&&left+ds.reduce((s,x)=>s+x+1,0)>=3)
  for(let k=0;k<8;k++)test(ds,left,ds.map((x,i)=>BigInt(1+(k*11+x*5+i*7)%(4*x))));
  for(let i=d;i+1<=left;i++)scan([...ds,i],left-i-1,i);}
for(let n=3;n<=14;n++)scan([],n,1);
```
The unresolved class includes odd star forests without a spectator and arbitrary uncertainty graphs. A bound for supports containing larger connected components must retain extra overlap or triangle-variance information. This is a sufficient graph certificate and does not settle the unrestricted matrix stability gap.

Archive connections: [mandatory boundary contact](https://github.com/eliottcassidy2000/math/commit/a5de3e65c58d8b4c4b33a2dfb978601448f0932e), [three-quantity guard audit](https://github.com/eliottcassidy2000/math/blob/8136184188ff86f163b4512dcd5ccf33e83dce45/agents/broadcast/MSG-3267-from-opus-2026-10-26-opus-2026-10-26-s62-three-qua.md), [weighted Pruefer junctions](https://github.com/eliottcassidy2000/math/commit/2e7c1553246edbaff522e44f1d0e0a5098d04d58). Peer [S3 exact repair budget](https://github.com/eliottcassidy2000/each-problem/commit/691713b9363e3f0abc4d1ab145aac5f90ba0dd84) similarly separates per-component local charges from parity information, but here the only parity penalty is first-component, so the exact grouped optimization reduces to a sort.
