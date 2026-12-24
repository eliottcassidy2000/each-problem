# Zero spectator padding for the S268 strong interacting tournament family

For every length N≥1, the unpadded extreme-back-arc wrapper in [the four-cell S268 construction](https://github.com/eliottcassidy2000/each-problem/commit/1035037192355a3f3154505aefadea10fccc8ce6) has the same Hamilton-count bins as its core. Thus 10N+2 vertices suffice for exactly 2^N strong rigid classes and floor(N²/4)+2 Hamilton values with the original multiplicities. This concerns the pinned family, not the unrestricted Hamilton spectrum.

## Reduction

Let x count 00, y count 11 and k count each of 01 and 10, so x+y+2k=N. For k=0 only the two constant words occur; otherwise every nonnegative such pair x,y occurs, by the two run compositions. The pinned core values are H=215^x 201^y 43855^k, M=13064^x 12864^y (11456·14888)^k. Its wrapper count is H+M. That construction already proves strong connectivity and rigidity without requiring spectators for either property.

If two different histograms collide then 2^(3N) divides H−H', since 8 divides each return count per cell. The old H-values differ: v₄₃(H)=x and v₁₇₉(H)=k. Since H' is odd this gives v₂(a^i b^j−1)≥3N, for a=215/201, b=43855/201² and (i,j) the differences in x,k (each bounded in absolute value by N).

## Large, intermediate and finite lengths

1. [Yu 1999, Thm. 1 and the bound stated after (1.1)](https://matwbn.icm.edu.pl/ksiazki/aa/aa89/aa8944.pdf#page=1) gives v₂(a^i b^j−1)<10^16 ln(max(N,3)). Apply it in Q(ζ₃), where 2 is inert, hence e=1, f=2, d=2, and the valuation of a rational equals v₂. Both inputs are units there, and the form is nonzero as just proved. In Yu's displayed bound take n=2, use 20√3·2<70, 4/(2ln 2)²<4, ln(4e⁵)<7 and the two height bounds <6 and <11. In particular no collision for N≥10^21, since ln(N)/N decreases there and 10^16 ln(10^21)<3·10^21.
2. For 171≤N≤10^21 the alleged equality implies (a²)^i(b²)^j=1 mod 2^512. Powers of 5 enumerate the units congruent to 1 mod 4, with order 2^510: repeated squaring gives v₂(5^(2^j)−1)=j+2. Lift the two coordinates one bit at a time to get one linear congruence in (i,j); cancel their common 2-power and put the resulting odd coefficient first. Its lattice has basis (M,0), (−r,1) in the notation of the replay. Two-dimensional size reduction preserves the lattice. The replay verifies with exact integers that the determinant exceeds 10^21 times either basis vector's l¹ norm. Cramer's rule then bounds both integral coordinates of any candidate in the box by strictly less than 1. Thus only (0,0) is possible.
3. At 1≤N≤170 the replay directly separates all 413,355 histogram bins across the 170 lengths. This finite check is for the small range only; steps 1 and 2 cover all other lengths.

The magnitude of H is not used to isolate its full low-bit word. Only distinct low residues of H at the available depth are needed. The [period-versus-cokernel atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/period-vs-cokernel/archive-notes.md) distinguishes an integral equality from an alias; here the height box rules out the alias.

```js
const T=512n,mod=1n<<T,mask=mod-1n, norm=x=>x&mask;
function inv(a,m){let [r,s,x,y]=[m,a,0n,1n];while(s){let q=r/s;[r,s]=[s,r-q*s];[x,y]=[y,x-q*y]}if(r!==1n)throw Error("gcd");return (x%m+m)%m}
function coord(x){let p=5n,v=1n,n=0n;for(let j=0n;j<T-2n;j++){if((x^v)&(1n<<(j+2n))){v=norm(v*p);n+=1n<<j}p=norm(p*p)}if(v!==x)throw Error("coordinate");return n}
const a=norm(215n*inv(201n,mod)),b=norm(43855n*inv(201n**2n,mod));
let A=coord(norm(a*a)),B=coord(norm(b*b)),M=mod/4n;
while(!(A&1n)&&!(B&1n)){A/=2n;B/=2n;M/=2n}
if(!(A&1n))[A,B]=[B,A];
const r=B*inv(A,M)%M;let u=[M,0n],v=[-r,1n];
const dot=(u,v)=>u[0]*v[0]+u[1]*v[1];
while(true){if(dot(u,u)>dot(v,v))[u,v]=[v,u];const d=dot(u,u),z=dot(u,v);const q=(z<0n?-1n:1n)*((2n*(z<0n?-z:z)+d)/(2n*d));if(!q)break;v=[v[0]-q*u[0],v[1]-q*u[1]]}
const abs=x=>x<0n?-x:x, det=abs(u[0]*v[1]-u[1]*v[0]),bound=10n**21n;
if(det!==M||[u,v].some(w=>bound*(abs(w[0])+abs(w[1]))>=det))throw Error("lattice bound");
let count=0;const powers=x=>Array.from({length:171},(_,i)=>x**BigInt(i));
const [h,i,j,m,n,o]=[215n,201n,43855n,13064n,12864n,11456n*14888n].map(powers);
for(let N=1;N<=170;N++){let S=new Set();for(let k=0;2*k<=N;k++)for(let x=0;x+2*k<=N;x++){if(!k&&x&&x!==N)continue;let y=N-x-2*k,z=h[x]*i[y]*j[k]+m[x]*n[y]*o[k];if(S.has(z))throw Error("collision "+N);S.add(z);count++}
if(S.size!==Math.floor(N*N/4)+2)throw Error("histogram");}
if(count!==413355)throw Error('count');
console.log(count);
```

Three distinct archival lenses: [Eisenstein splitting](https://github.com/eliottcassidy2000/math/commit/50af0ab0d93cfa406e001b8a82a7505dc54f6e4e) motivates checking which local field keeps the valuation unchanged, rather than silently passing to an auxiliary field; [the far-element margin](https://github.com/eliottcassidy2000/math/commit/3a1b24f0b89da8c6ba59178a929a722f32219c4e) suggests explicitly bridging local and asymptotic scales; [the OCR second-moment correction](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915852f031921e430b15) separates aggregate statistics from the named conflict, here a specific histogram difference.
