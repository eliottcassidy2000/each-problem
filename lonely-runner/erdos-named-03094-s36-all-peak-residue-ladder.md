# S36 general resonance ladder: all maximal peaks, signed phases, and a uniform far cutoff

Named transfer 812, logical index 3094, kind-pasteur 2026-07-06 S36. [Actual source reflection](https://github.com/eliottcassidy2000/math/blob/657c77846415430de603e501a042642a7e9a09c2/07-reflections/the-resonance-ladder-is-the-spectrum-mechanism-kps-S36.md), all three scripts and their outputs read. S36's empirical one-selected-peak formula needs both sides and every global maximum. In particular the source's output for the doubled AP plus spectator reports rho=0 even though every individual peak has positive descent slopes.

## Uniform exact residue formula

Let B be any nonempty finite set of positive integral speeds, W=max B, f(t)=min_(b in B)||bt||, mu=max f. List the finitely many global maxima t_i modulo 1, and the actual descending slopes rho_i,+ and rho_i,- to their right and left respectively. Each is a positive integer <=W. For an added positive integer speed x>4W^3, put y_i in [-1/2,1/2] equal to x t_i modulo 1. If any |y_i|>=mu, then M(B+x)=mu. Otherwise the exact formula is
```
M(B+x) = max_(i,eps=+1,-1) (mu*x + eps*rho_i,eps*y_i)/(x+rho_i,eps).
```
Equivalently the loss is the minimum of rho_i,eps*(mu-eps*y_i)/(x+rho_i,eps). For fixed residue x modulo the lcm of the peak denominators, all y_i are fixed. Eventually the minimum is the term with smallest numerator charge, breaking a tie by the largest slope; the crossing of any two rational functions is an explicit linear inequality in x. In the *simultaneous* resonance class all y_i=0, so the exact asymptotic ladder uses the smallest slope over both sides of every peak, not the slope read from one arbitrary witness.

Proof. The graph f consists of finitely many line segments. Every breakpoint, including 0 and 1, is a rational with reduced denominator <=2W: each cusp is at a multiple of 1/(2b), and two affine pieces intersect with denominator a nonzero |b +/- c|. Their values also have denominator <=2W. Distinct breakpoint times differ by >=1/(4W^2); distinct heights by >=1/(4W^2). There are no constant pieces, since all original slopes are nonzero. On either first segment from a global maximum, f(t_i+eps*d)=mu-rho*d. If |y_i|<mu, take d=(mu-eps*y_i)/(x+rho). It is positive and <1/x<1/(4W^2); the solution is on that first segment and the outlier distance there is exactly mu-rho*d, since it has reached the corresponding signed safe boundary without a wrap. The height loss is < W/x <1/(4W^2), so every maximizer of the enlarged bank lies in a segment adjacent to a base global maximum; all other segments have endpoints at lower height. To upper-bound along an adjacent segment, for d past the stated intersection the base is at most its intersection value. For smaller d the outlier is either moving away from zero and below its boundary value, or is initially moving toward zero, with distance at most |y_i| until it crosses zero. The direction moving away attains at least |y_i|. Taking both directional candidates therefore gives the exact maximum. The peak reflection may be used to restrict the list to [0,1/2] without losing the two directions.

The bound 4W^3 is deliberately universal, not necessarily least. A useful simpler all-height bound: for a target beta<mu, move from a base maximizer to the nearest point satisfying ||xt||>=beta; the distance is <=beta/x. Lipschitz constant W implies
```
x >= W*beta/(mu-beta) => M(B+x)>=beta.
```
If the (n-1)-speed base is known to satisfy mu>=1/n, this proves that the single outlier gap (1/(n+1),2/(2n+1)) cannot occur for x>=2nW, without a phase or spectral assumption. At n=12 this is the conditional 24W cutoff using the 11-speed lower bound. It does not prove a general 12-speed gap theorem.

## Exact hostile all-height example from the source

For B={1,2,4,...,20}, mu=1/11. When x is not a multiple of 11, t=1/11 gives the plateau. For x=11j with j odd, t=3/22 has all even speeds at safe residues (3 is a unit mod 11), speed 1 at distance 3/22 and the outlier at 1/2. The plateau survives the apparent resonance. For x=22m, divide the even speeds by two; the spectator 1 never reduces their maximum, because choosing t=u/2 or (u+1)/2 gives the same phases for all even runners and at least one of the two positions has distance of speed 1 >=1/4. Thus M is exactly m/(11m+1) for even j=2m.

Here is a direct proof for every pure AP {1,...,n-1} plus nj. The lower bound j/(nj+1) has witness t=j/(nj+1), where every one of 1,...,n-1 has distance at least j/(nj+1) and speed nj binds. For upper bound suppose the value a>j/(nj+1)>=1/(n+1). Place t between adjacent terms p/q,r/s of the Farey sequence of order n-1 (mod 1). Since p,r are integers, f_AP(t)<=min(qt-p,r-st)<=1/(q+s), with q+s>=n and rq-ps=1. Thus q+s=n and the mediant is c/n. The two inequalities at level a imply |t-c/n|<=(1/n-a)/min(q,s)<=1/n-a. So ||njt||<=nj(1/n-a)<a, contradiction. The n=2 Farey endpoints also satisfy this argument.

The S36 assertion that one arbitrary witness resolves all resonances is therefore false even on one of its own named 11-speed bases. Moreover the source's inequality Delta_x<D alone only bounds the count of sampled grid points by one, not zero; correct phase-dependent integer test for an open interval (L,U) is floor(L/D)+1 < U/D. The generalized exact decoder separates these issues from the conjectural 12-speed exclusion. It also explains why the spectrum order k is not literally a defect count: in simultaneous resonance, mu=a/D and x=jD give M=aj/(Dj+rho), so reduced k=((D-na)j+rho)/gcd(aj,Dj+rho). The gcd divides a*rho, and the numerator generally depends on j, not merely the number of perturbed speeds.

## Exact replay (945 rows)
```js
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a}
function exact(v,all=false){
 let A=0,B=1,peaks=new Map,D=new Set();
 for(let i=0;i<v.length;i++){D.add(2*v[i]);for(let j=0;j<i;j++){D.add(v[i]+v[j]);D.add(Math.abs(v[i]-v[j]))}}
 for(let q of D)for(let p=1;p<=q/2;p++){
  if(!q)continue;
  let a=Math.min(...v.map(x=>{let r=x*p%q;return Math.min(r,q-r)}));
  if(a*B>A*q){A=a;B=q;if(all)peaks.clear()}
  if(all&&a*B===A*q){let d=gcd(p,q);peaks.set((p/d)+"/"+(q/d),[p/d,q/d])}
 }
 return {A,B,peaks:[...peaks.values()]}
}
function ladder(v,x){
 let {A,B,peaks}=exact(v,true),win=[0,1];
 for(let [p,q] of peaks){
  let y=(p*x)%q;if(2*y>q)y-=q;
  if(Math.abs(y)*B>=A*q)return [A,B];
  let R=0,L=0;
  for(let w of v){let r=w*p%q;if(Math.min(r,q-r)*B!==A*q)continue;
   if(2*r===q){R=Math.max(R,w);L=Math.max(L,w)}
   else if(2*r<q)L=Math.max(L,w);else R=Math.max(R,w);
  }
  for(let [rho,sgn] of [[R,1],[L,-1]]){let z=[A*x*q+sgn*rho*y*B,B*q*(x+rho)];if(z[0]*win[1]>win[0]*z[1])win=z}
 }
 return win
}
let rows=0;
for(let W=1;W<=6;W++)for(let mask=0;mask<1<<(W-1);mask++){
 let v=[...Array(W-1)].map((_,i)=>i+1).filter((_,i)=>(mask>>i)&1).concat(W);
 for(let x=4*W**3+1;x<=4*W**3+15;x++){
  let a=ladder(v,x),b=exact([...v,x]);
  if(a[0]*b.B!==a[1]*b.A)throw Error("mismatch");rows++;
 }
}
if(rows!==945)throw Error("rows");
```
A peak list is the smallest marked base data needed by this large-outlier formula; it is not merely one witness, or the sum of all active speeds. The [colored sharp forest enumeration](https://github.com/eliottcassidy2000/math/commit/653f07d59249eb336684049b752a58b649a49620) likewise separates canonical objects from chosen presentations; [the exact quadratic-octahedral section](https://github.com/eliottcassidy2000/math/commit/d222daeb8cddf028d49fb15e3b3e57631402b6e8) retains every integral residue phase; [localized Gaussian collisions](https://github.com/eliottcassidy2000/math/commit/14bf0135f00a23cec89d1d181ef9f5ebdcc6d182) preserve angular window and residue concurrently. This is complementary to [Lagrange's inverse dilation](https://github.com/eliottcassidy2000/math/blob/de4d7a48fced64193cf86f41671ecb6fff3f7c52/research/runner-zero-shift-dilation-inverts-all-923-jumps.md), which recovers a full named periodic jump array rather than one extremal value.
