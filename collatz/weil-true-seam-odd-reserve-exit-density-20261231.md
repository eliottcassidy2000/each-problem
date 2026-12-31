# Odd reserve exit: a true Collatz descent gate below one tenth of odd starts

Transfer 767. Frozen [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-23_zero_regiment_projected_collatz_true_seams/README.md), which audits the [Zero-Regiment Calculus Collatz stack](https://github.com/jackyreaps/zero-regiment-calculus/tree/main/collatz). This transfer uses the source's standard positive odd-step identities, not the modified projected descent.

Let S(n)=oddpart(3n+1), odd ascending n=2^(m+1)q-1, m>=1 and q positive odd. The source puts a=3^m q, v=v2(a-1), z=(a-1)/2^v and gives first-cooled u=1+3*2^(v-1)z when v>=2. It certifies the good seam v=1 by a smaller join. When v=2r+1 is odd, r>=1, there is an exact extra exit that is stronger than the source's crude quartering bound.

**Exit theorem.** After the m+1 initial S steps and then r-1 exact quarterings, the true state is y=1+4*3^r*z. Its next odd step is
 S(y)=(3^(r+1)z+1)/2^b, b=v2(3^(r+1)z+1)>=1.
Indeed 3y+1=4(3^(r+1)z+1). The integer z retains its literal residue, so even at the exceptional exponent two, the extra dyadic division is exactly known.

For fixed (m,r,b) let M=3^m, v=2r+1 and take z0 the least positive CRT solution
 2^v z0 = -1 mod M,
 3^(r+1)z0 = 2^b-1 mod 2^(b+1).
These conditions are equivalent to q=(2^v z+1)/M integral odd and the two exact valuations v,b. Every lift z=z0+j*M*2^(b+1), j>=0, has the same arithmetic description. A sufficient universal descent certificate is:
  2^(m+v+1+b) > 3^(m+r+1)
and
  (3^(r+1)z0+1)/2^b < 2^(m+1)(2^v z0+1)/M-1.
The first inequality says the initial n grows faster with z than the exit state does; the second tests the smallest actual positive lift. Hence all lifts descend below n. No assumption on intermediate heights or the projected map is used.

Example m=2, v=3, b=1: z0=1, q=1, n=7, exit 5; all lifts in that class descend. The old high-reserve criterion used v>=5 for m=2, but this exit uses v=3. In fact for m=2, v=3 all b>=1 work (direct coefficient comparison, n> exit already for z=1).

**Density certificate.** Among odd positive starts, m has density 2^(-m-1); conditioned on m, each exact (v,b) above has density 2^(-v-b). This follows from q varying over the single residue class modulo 2^(v+b+1) and being odd. The restriction q not divisible by 3 multiplies by exactly 2/3 because the CRT progression in q has power-of-two stride. The source's initial local induction gates leave at most 23/192 of odd starts (including immediate contraction, good seam, smaller odd preimage, and high reserves m=1 v>=3 and m=2 v>=5).
Enumerate 1<=m<=12, 1<=r<=15, 1<=b<=24; 4,320 triples, of which 4,157 pass the two exact inequalities. Of these 3,461 are disjoint from the source's two counted high-reserve gates. Sum their dyadic densities and multiply by 2/3. The additional odd-start density is
 (2/3)*1138998219683410258560/37778931862957161709568
 = 0.02009935456...
The remaining potential minimal-counterexample pool is at most
 44135965620638318251/442721857769029238784 = 0.0996923121... < 1/10
of odd starts, i.e. <1/20 of all positive starts. This is a statement about a finite disjoint bank of local induction certificates, **not** an unconditional density-of-termination theorem, and emphatically not all Collatz.

Exact replay:
```javascript
function mod(a,m){return ((a%m)+m)%m}
function inv(a,m){let [x,y,u,v]=[1n,0n,0n,1n];while(m){let q=a/m;[a,m]=[m,a%m];[x,u]=[u,x-q*u];[y,v]=[v,y-q*v]}if(a!==1n)throw Error("inverse");return x}
const den=1n<<75n;let num=0n,total=0,extra=0;
for(let m=1;m<=12;m++)for(let r=1;r<=15;r++)for(let b=1;b<=24;b++){
 let v=2*r+1,M=3n**BigInt(m),A=1n<<BigInt(b+1);
 let z3=mod(-inv(1n<<BigInt(v),M),M);
 let z2=mod(((1n<<BigInt(b))-1n)*inv(3n**BigInt(r+1),A),A);
 let z=z3+M*mod((z2-z3)*inv(M,A),A);
 let q=((1n<<BigInt(v))*z+1n)/M;
 let n=(1n<<BigInt(m+1))*q-1n,u=(3n**BigInt(r+1)*z+1n)/(1n<<BigInt(b));
 let slope=(1n<<BigInt(m+v+1+b))-3n**BigInt(m+r+1);
 if(slope>0n&&u<n){total++;if(!((m===1&&v>=3)||(m===2&&v>=5))){extra++;num+=den/(1n<<BigInt(m+1+v+b));}}
}
if(total!==4157||extra!==3461||num!==1138998219683410258560n)throw Error("census");
if(10n*(23n*den-128n*num)>=192n*den)throw Error("threshold");
```
Prior lenses: [affine endpoint-content laws](https://github.com/eliottcassidy2000/math/commit/77aed30fb60819b4adf7a1e2b8207d2ab4d8e189), [composable first-crossing packets](https://github.com/eliottcassidy2000/math/commit/b5856050379c343303db3e4bea32074ac1c44af8), [March curvature reset](https://github.com/eliottcassidy2000/math/commit/78c6574c3ebef14b66fc7a925d1a17be9b1e1db9). The sharp missing edge in the prior audit is precisely the exponent-two endpoint; the theorem pays for its actual extra valuation rather than calling a coarse contraction a proof. This complements the [finite 7-gon/Collatz tree realization](https://github.com/eliottcassidy2000/each-problem/commit/8b7aea8d04827f78b65d8eb3deb9809c847335a9), which preserves literal inverse steps but does not cover the positive integers.

Even v reaches an exponent-one positive ascent, so this new certificate does not remove all residual starts. The harder target is a genuinely complete join/first descent for the low-reserve or repeatedly re-entering classes.
