# S190 — planar Hamilton interfaces: all-order parity basis and prime-height tariffs

2026-12-23 | Littlewood archive pass 55

Source: [S190 planar interface theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session190_constructive_links_20261104/planar/session190-planar/PROOF.md). Extend its six-port rational rank365/binary rank364 result to every boundary length, with physically realizable planar parity probes and the first odd-prime and higher-dyadic precision thresholds. Inputs: Cygan–Kratsch–Nederlof [matching connectivity, Cor.3.5](https://arxiv.org/abs/1211.1506), Di Francesco–Golinelli–Guitter [Meanders and TL, Eqs.5.18,5.29](https://arxiv.org/abs/hep-th/9602025). The latter already proves the one-component meander determinant; we use it, not claim priority for it.

## 1. A planar binary basis by composition seams

Retain S190's precise live spanning linear-forest state (d,M) on k cyclic ports, D={i:d_i=1} of size 2m>0, d_i in {0,1,2}, and M a noncrossing matching of D. Exterior gluing matches d with 2−d and tests connectedness of the alternating two-colored matching union. Each individual state has the planar subdivided-path unit probe from S190, with private interior and no boundary-boundary edges.

On 2m endpoints, use just Dyck matchings of height at most two. These correspond exactly to compositions of m: each consecutive block of 2b endpoints has an outer arch and b−1 inside adjacent pair arches. Label by the m−1 binary cut decisions between consecutive endpoint pairs. Two such matchings form one loop exactly when the cut words complement.

Necessity: a common cut separates the union; a common uncut seam gives the same inner adjacent edge on both sides, which is a separate two-edge loop. For sufficiency induct when adding one endpoint pair: it forms a new singleton block on one shore and extends the terminal block on the other. The old outer edge on the extending shore is replaced in the union by a three-edge path through both new endpoints. It preserves a single loop. The m=1 base is the doubled edge. Thus the 2^(m−1) height-two matchings have a permutation connectivity submatrix, with known complement mate.

By the cited CKN full-matching rank bound over F2, the noncrossing submatrix has rank at most 2^(m−1). Our explicit planar basis attains it. Both endpoints of every probe remain identified; no nonplanar probe is required. In fact for any two noncrossing M,N, writing L_b for these composition matchings and b-bar for complement,

    M_conn(M,N) = sum_b M_conn(M,L_b) M_conn(L_bbar,N) (mod 2).

This follows from the full rank of the permutation submatrix. For each degree pattern the composition unit probes therefore determine **every** exterior response parity, though not every original profile parity. It is an exact minimal linear probe bank in the formal-response sense (not arbitrary nonlinear encoding).

The complete live interface K_k has rational dimension L_k=C_(k+1)−2^k as before; its F2 rank is now

    R_k=sum_(m>=1) binom(k,2m) 2^(k−2m) 2^(m−1)
       = ((2+sqrt2)^k+(2−sqrt2)^k−2*2^k)/4.

Here choosing D and the degree-zero/two pattern on its complement accounts for all blocks, and swapping complementary column sectors gives a block diagonal matrix even when d≠2−d. The parity-probe compression is exponentially increasing with k (ratio R_k/L_k = O(k^(3/2)((2+sqrt2)/4)^k)). The conclusion is about arbitrary *counts modulo two*, not Hamiltonicity existence on graphs.

## 2. Rational inversion and exact p-height determinant

Write M_m for the C_m-by-C_m one-component noncrossing connectivity matrix. The cited meander determinant formula implies

    |det M_m| = product_(i=1..floor((m+1)/2)) i^a_(m,2i−1),
    a_(m,j)=binom(2m,m−j)−2binom(2m,m−j−1)+binom(2m,m−j−2).

In particular every M_m is rationally invertible, so K_k has exact rational rank L_k at every k. All S190 unit probes suffice for integer profile recovery by rational inversion; not all columns isolate a coordinate anymore.

For any prime p, group the determinant valuation by p^e|i. The sum of a_(m,2i−1) over such i is the multiplicity of the Chebyshev root 2cos(pi/(2p^e)) in the meander Gram determinant, since U_j vanishes there exactly when 2p^e divides j+1. By the cited source's Eq.5.29 it is the number of Dyck paths of semilength m reaching height 2p^e−1. Therefore, if H(P) is maximum height,

    v_p(det M_m) = sum_P floor(log_p(floor((H(P)+1)/2))),
    v_p(det K_k) = sum_(m>=1) binom(k,2m) 2^(k−2m) v_p(det M_m).

The logarithms are integer floors (or count prime power thresholds), no real approximation needed. This is a height tariff, not a Smith diagonalization: determinant total alone does not identify the distribution of elementary divisors.

The first failure of invertibility over F_p is **k=4p−2**. Indeed height 2p−1 is possible first at m=2p−1, where its unique Dyck path is the rainbow. All smaller blocks have determinant prime to p. At k=4p−2 there is one all-ones block with valuation one, so exactly one invariant factor divisible by p, and exactly one p-blind direction. This is the sharp first formal boundary at p=2,3,5,7: 6,10,18,26 ports. It does not construct connected physical patches realizing the kernel vector for every p.

## 3. Exact dyadic precision ladder through fifteen ports

For an integer matrix A with nonzero determinant, Smith diagonal factors 2^v times odd units show that reading A f modulo 2^s recovers arbitrary f mod2 iff s>max v. The deficit C_m−2^(m−1) counts its 2-divisible factors. The e=1 height term of the determinant formula is the same deficit, because the number of paths of height <=2 is 2^(m−1). The first extra valuation beyond this deficit occurs at e=2, height7. For m<=6 every 2-divisible factor has valuation one. At m=7 precisely one path reaches height7, hence exactly one factor has valuation two, none more. This yields the sharp full-interface precision:

- k=2..5: modulo2 suffices;
- k=6..13: modulo4 necessary and sufficient;
- k=14..15: modulo8 necessary and sufficient.

At k=14 there is one valuation-two factor; at k=15 there are 30 copies, indexed by the omitted endpoint and its degree. Conversely a factor divisible by 2^s produces an odd coordinate in the response kernel mod2^s using unimodular Smith change of basis. The claim concerns arbitrary formal profile vectors; physical connected-graph realizability of all null directions is not implied.

Sample totals (k,L_k,R_k,v2,v3):
6,365,364,1,0;
10,57762,53296,4466,1;
14,9678461,7303360,2375102,19720;
15,35324902,24946816,10378116,134416.

## 4. Exact checks and the next open structural target

The JS replay computes the actual matching matrices and local Smith factors through m=7. At m=7 the 2-primary multiplicities by exponent are (64,364,1); 3-primary (365,64). At m=6: 2-primary (32,100), 3-primary (122,10). Through this range all tested p=2,3,5 primary exponent multiplicities agree with the hypothesis that Smith diagonals are the lcm of 1..floor((H+1)/2) over paths sorted by height. **This general Smith-height statement is a conjecture here**, not established by the determinant or mod2 rank. An integral height-filtered unimodular transform is the appropriate next target; arbitrary nonunit rational diagonalizations do not establish it.

S190's square-sum component ports, S188 shared observer corner bank, S189 signed seam rotation, and the S178 nested strip escape bound are useful distinct archival lenses: finite parity basis, named address economy, complement seam, and boundary-height growth. The peer S6003 fixed-order Smith lattice offers the integral change-of-basis question; S190's Catalan walks also connect to the Sierpinski/Pascal tower without identifying them.

```js
const assert=(b,m)=>{if(!b)throw Error(m)};
function match(n){if(n===0)return [{a:[],h:0}];let out=[];for(let j=1;j<n;j+=2)for(const L of match(j-1))for(const R of match(n-j-1)){let a=Array(n);a[0]=j;a[j]=0;for(let i=0;i<L.a.length;i++)a[i+1]=L.a[i]+1;for(let i=0;i<R.a.length;i++)a[i+j+1]=R.a[i]+j+1;out.push({a,h:Math.max(L.h+1,R.h)})}return out}
function connected(a,b){let seen=new Set(),x=0;do{seen.add(x);x=a[x];seen.add(x);x=b[x]}while(x);return +(seen.size===a.length)}
function inv(x,mod){let a=x,b=mod,u=1,v=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}assert(a===1,"inverse");return (u%mod+mod)%mod}
function smithLocal(A,p,K){let mod=p**K,N=A.length,offset=0,counts=[];A=A.map(row=>row.slice());for(let k=0;k<K;k++){let start=offset;for(;offset<N;offset++){let r=-1,c=-1;outer:for(let i=offset;i<N;i++)for(let j=offset;j<N;j++)if(A[i][j]%p!==0){r=i;c=j;break outer}if(r<0)break;[A[offset],A[r]]=[A[r],A[offset]];for(let i=offset;i<N;i++)[A[i][offset],A[i][c]]=[A[i][c],A[i][offset]];let v=inv(A[offset][offset],mod);for(let i=offset+1;i<N;i++){let u=A[i][offset]*v%mod;if(u)for(let j=offset+1;j<N;j++)A[i][j]=(A[i][j]-u*A[offset][j]%mod+mod)%mod;A[i][offset]=0}}counts.push(offset-start);if(offset===N)break;mod/=p;for(let i=offset;i<N;i++)for(let j=offset;j<N;j++){assert(A[i][j]%p===0,"div");A[i][j]/=p}}return counts}
let rows=[];for(let m=1;m<=7;m++){let X=match(2*m),A=X.map(x=>X.map(y=>connected(x.a,y.a))),out={m,size:X.length};for(const p of [2,3,5]){const c=smithLocal(A,p,5),pred=[];for(let k=0;k<c.length;k++)pred.push(X.filter(x=>{let h=Math.floor((x.h+1)/2);return p**k<=h&&h<p**(k+1)}).length);assert(JSON.stringify(c)===JSON.stringify(pred),"height Smith mismatch "+JSON.stringify({m,p,c,pred}));out[p]=c}let inds=X.map((x,i)=>x.h<=2?i:-1).filter(i=>i>=0),B=inds.map(i=>inds.map(j=>A[i][j]));out.low2=smithLocal(B,2,2);rows.push(out)}console.log(rows)
```
