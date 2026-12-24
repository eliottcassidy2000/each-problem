# Rotation 249 — S14/THM020: unbounded transitive-block counterexamples to Newton and log-concavity

Source [March 5 S14 THM020](https://github.com/eliottcassidy2000/math/blob/0654d455472e02108d9a8082a7de8c24867ec264/01-canon/theorems/THM-020-real-roots.md). S12 established Mantel real-rootedness through order 8; [Lagrange's concurrent exact order-nine counterexample](https://github.com/eliottcassidy2000/each-problem/commit/cfeb8c32ff2bc1b56c4560528970352b2675bc22) settled first failure. Here we extend that specific tournament family to *ordinary log-concavity failure*, not just Newton inequalities.

Let T_m=C3[TT_m,TT_m,TT_m] be the cyclic three-block blowup with internally transitive blocks of size m. Write I(Ω(T_m),z)=sum a_k z^k, degree m. Set R=a_{m-1}/a_m and S=a_{m-2}/a_m. For every m>=2:

a_m=(m!)^2,
R=m(3m+1)/4,
S=m(m-1)[216+5192(m-2)+1419(m-2)(m-3)+62(m-2)(m-3)(m-4)]/1728.

**Sharp within this top-three coefficient family.** Newton's necessary condition R²>=2m S/(m-1) fails for every m>=3, since with x=m-3,

1728/m² · (R²-2m S/(m-1)) = -16-6618x-1866x²-124x³.

Ordinary log-concavity R²>=S fails for every m>=8. For y=m-8,

1728/m · (S-R²)=29646+62001y+17856y²+1811y³+62y⁴>0.

The same top pair satisfies ordinary log-concavity for 2<=m<=7 (direct substitution); no claim that lower coefficient pairs are log-concave in the smaller members. At m=8 the ratios R=50, S=10549/4 yield R²<S. Thus every tournament order n>=24 admits an ordinary non-log-concave packing polynomial by adjoining ordinal singleton vertices, which cannot participate in cycles. This does not claim order 24 is the first possible ordinary LC failure. Newton counterexamples exist at every n>=9 by the same padding.

## Exact count (all m)

In a cycle crossing all three blocks, the block labels follow r runs of A,B,C in cyclic order. A specified vertex subset with a,b,c positive entries contributes

C(a,b,c)=sum_{r=1}^{min(a,b,c)} (r!)³ S(a,r)S(b,r)S(c,r)/r,

where S(a,r) are Stirling numbers of the second kind and (a+b+c) must be odd. Indeed assign the vertices in each block to r labeled nonempty runs; the internal transitive order forces each run's order; quotient by r rotations of the A runs. No other cycle is possible. Define w(e)=C(1+e_A,1+e_B,1+e_C)/[(1+e_A)!(1+e_B)!(1+e_C)!] for e_i>=0 and even e_A+e_B+e_C. A pure triangle has e=0,w=1.

To count k=m-h cycles, the minimal use is k per block, and the surplus E=sum e over special (nontriangle) cycles satisfies E_i<=h. For a multiset of special types of multiplicities b_e, t=sum b_e, the normalized contribution to a_{m-h}/a_m is

(m)_{h+t} · prod_e w(e)^{b_e}/b_e! · prod_{i=A,B,C}1/(h-E_i)!.

This is direct labeled set counting: allocate vertices to cycles and unused slots, divide by permutations of identical cycle types and by (k-t)! for triangles. In particular h=0 gives a_m. At h=1 allowable nonzero extras are permutations of (1,1,0), each w=1/4; at most one such special cycle, giving R=m+3(m)_2/4.

At h=2, all nonzero types are permutations of:
- (0,0,2): w=1/6;
- (0,1,1): w=1/4;
- (0,2,2): w=1/36;
- (1,1,2): w=13/24;
- (2,2,2): w=181/216.

Each consumes at least two surplus vertices, so t<=3. Sum the finite multisets with E_i<=2, using the above formula. The resulting coefficients of (m)_{2+t}, multiplied by 1728, are exactly (216,5192,1419,62). The supplied exact integer proof replay derives these numbers from the Stirling formula, not a fit. Note 62 here is a weighted combinatorial coefficient numerator, not a count of sampled boards.

## Reproduction

```js
const F=n=>n<=1?1n:BigInt(n)*F(n-1), S=(n,r)=>n===0?BigInt(r===0):r===0?0n:BigInt(r)*S(n-1,r)+S(n-1,r-1);let types=[];for(let a=0;a<=2;a++)for(let b=0;b<=2;b++)for(let c=0;c<=2;c++)if(a+b+c>0&&(a+b+c)%2===0){let C=0n;for(let r=1;r<=Math.min(a,b,c)+1;r++)C+=F(r)**3n*S(a+1,r)*S(b+1,r)*S(c+1,r)/BigInt(r);let d=F(a+1)*F(b+1)*F(c+1);if(C*216n%d)throw Error("denom");types.push({e:[a,b,c],w:C*216n/d});}const D=48n*216n**3n;let B=[0n,0n,0n,0n];function rec(i,t,e,w,den){if(i===types.length){let d=den*e.reduce((a,j)=>a*F(2-j),1n);if(D*w%d)throw Error("scale");B[t]+=D*w/d;return}let p=types[i];for(let k=0;k<=3-t;k++){let f=e.map((a,j)=>a+k*p.e[j]);if(Math.max(...f)<=2)rec(i+1,t+k,f,w*p.w**BigInt(k),den*216n**BigInt(k)*F(k));}}rec(0,0,[0,0,0],1n,1n);if(B.some((b,t)=>b*1728n!==D*[216n,5192n,1419n,62n][t]))throw Error("coeff");let controls=0;for(let m=3n;m<=1000n;m++){let x=m-3n,y=m-8n,P=216n+5192n*(m-2n)+1419n*(m-2n)*(m-3n)+62n*(m-2n)*(m-3n)*(m-4n);if(108n*(3n*m+1n)**2n-2n*P!==-16n-6618n*x-1866n*x*x-124n*x*x*x)throw Error("Newton");if(y>=0n&&(m-1n)*P-108n*m*(3n*m+1n)**2n!==29646n+62001n*y+17856n*y*y+1811n*y**3n+62n*y**4n)throw Error("LC");controls++;}return {B:B.map(b=>String(b*1728n/D)),controls}
```

Run as function body; it returns integer numerator tuple and 998 algebraic checks. At m=2 the full polynomial is 1+14z+4z², at m=3 it is 1+676z+270z²+36z³, independently confirmed by literal directed cycle enumeration.

Three archive roots: [THM020 real roots](https://github.com/eliottcassidy2000/math/blob/0654d455472e02108d9a8082a7de8c24867ec264/01-canon/theorems/THM-020-real-roots.md), [S12 sharp induced conflicts](https://github.com/eliottcassidy2000/each-problem/commit/a39ac049519e29e68b3a5de6e931bf46bd6b5b75), [S13 Poisson length marks](https://github.com/eliottcassidy2000/each-problem/commit/9895ce883c88b5d5536ccdcf52ce71966ee1314f). The run partition is the finite Stirling analogue of the old staircase slot budget. It extends Lagrange's order-nine transitive-block proof and links to [Euclid's nonlinear packing observer](https://github.com/eliottcassidy2000/each-problem/commit/7be430a454fc48956fa4c8a3c3ac6912556316b7): high packing coefficients can even violate ordinary LC, so their geometry must not be assumed when using named lower-grade statistics. No conclusion about arbitrary Chan–Pak heights.
