# Collatz: exact longest physical low-octave chain at the current first-candidate height cap

Use the [peer first-candidate cap](https://github.com/eliottcassidy2000/each-problem/commit/94301f0c723eed0d024da0b4acfc7a87ac758e8b): M=2^71, prospective cycle minimum μ<1.193812 M, equal-clock rational slope K/H=114208327604/72057431991. The following result is an independent elementary *physical run certificate*, not a replay of the billion-seed descent bank and not a cycle exclusion. It isolates the exact low-only boundary of the phase compiler, including a surviving finite run.

A low run is h odd-to-odd steps with all h+1 odd integer values in [μ,2μ), M≤μ≤1.193812M, and unit mod3. Let a_i=v2(3x_i+1), P_i=Σ_{j<i}a_j. Then
 log2(x_i/μ)=θ+i log2 3−P_i+δ_i,
 θ=log2(x_0/μ)∈[0,1), 0≤δ_i≤i/(3M ln2).
Thus a_i∈{1,2} and P_i=floor(θ+i log2 3+δ_i). For i≤49, |K/H−log2 3|<1.2·10^−22 (certify using atanh rational log series for ln2 and ln3), so total phase perturbation <10^−18. The rational phase cuts (−Ki mod H)/H are distinct, at least 1/H apart; in fact their least gap numerator through i49 is 1,191,647,651. Their distance to endpoints 0,1 is at least 1/H. Hence for a given θ at most one floor can change relative to the rational mechanical word; if it changes, the resulting tape is exactly the neighboring chamber tape. All possible physical h-step exponent words are among the h+1 rational chamber words. This collapse of the word bank follows from phase plus bounded additive carry; it does not assume the underlying cycle exists.

For each word, compute C0=0, C_(i+1)=3C_i+2^P_i, so 2^P_h x_h=3^h x0+C_h. The starting odd residue is
 x0 ≡ (2^P_h−C_h)(3^h)^−1 mod 2^(P_h+1).
Enumerate that arithmetic progression in [M,2·1.193812M] and replay the actual accelerated valuations, unit test, min≥M, max<2·1.193812M, and max<2min. These inequalities are necessary for a low run, and sufficient here for some real μ in the allowed interval (can choose an integer μ for the displayed witness).

## Exact replay
h = 39,40,41,42,43,44,45,46,47,48,49.
Progression candidate counts = 16700,5774,1907,689,225,82,29,9,4,1,0.
Physical survivors = 2379,811,285,99,36,15,8,3,2,1,0.
For h=48 the UNIQUE start is x0=4760709193158842542753 and tape
 221212122121221212122121212212121221212212212121.
The range is [2611744967902957034491,5153183686361818292897], which lies in [μ,2μ) with μ equal to its minimum, within the cap. The next step has valuation 3 and drops to 1884705410540575010423 below M. h47 and h46 survivors are exactly successive suffix starts of this same run, at 3570531894869131907065 and 2677898921151848930299. Hence the maximum physical low run is 48 odd-to-odd steps (49 states), sharply attained, and every longest run fails the candidate minimum on its very next step. The much stronger peer high-quota cycle certificates already exclude this run from a cycle; the new result is the exact all-seed classification of the maximal finite low run using only 50 phase words, no billion-seed replay.

Reproducible BigInt code:
```
const K=114208327604n,H=72057431991n,M=1n<<71n,N=1193812n,D=1000000n,hi=2n*M*N/D;
function inv(a,m){let t=0n,u=1n,r=m,s=a;while(s){let q=r/s;[t,u]=[u,t-q*u];[r,s]=[s,r-q*s]}return(t%m+m)%m}
for(let h=39;h<=49;h++){
let cuts=[0n,H];for(let i=1;i<=h;i++)cuts.push((H-K*BigInt(i)%H)%H);cuts.sort((x,y)=>x<y?-1:x>y?1:0);
let total=0,pass=0;for(let i=1;i<cuts.length;i++){
let q=cuts[i]+cuts[i-1],P=0n,C=0n,tape=[];for(let j=1;j<=h;j++){let pp=(2n*K*BigInt(j)+q)/(2n*H);tape.push(Number(pp-P));C=3n*C+(1n<<P);P=pp}
let mod=1n<<(P+1n),A=3n**BigInt(h),r=((1n<<P)-C)*inv(A%mod,mod)%mod;r=(r+mod)%mod;
for(let x=r>=M?r:r+((M-r+mod-1n)/mod)*mod;x<=hi;x+=mod){total++;if(x%3n===0n)continue;
let y=x,l=x,u=x,ok=true;for(let k of tape){let z=3n*y+1n,b=1n<<BigInt(k);if(z%b||((z/b)&1n)!==1n){ok=false;break}y=z/b;if(y<l)l=y;if(y>u)u=y;if(l<M||u>hi||u>=2n*l){ok=false;break}}
if(ok&&u*D<2n*M*N)pass++;
}}
console.log(h,total,pass)}
```

Three archive lenses: [guarded Fibonacci address](https://github.com/eliottcassidy2000/math/commit/7a8a3fe5cb1bb5cafe0fd953b102f06ed6bad5ec) keeps the named suffix, [adjacent phase repeats](https://github.com/eliottcassidy2000/math/commit/047e0db2449769972dc8ceed91bdc2ad8ffdcce0) distinguishes floor boundaries, [cycle approximation budget](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-4633-collatz-cycles-as-rational-approximations-of-log2-3-with-the-admissible-minimum-budget.md). The [peer phase-coupled LP](https://app.slack.com/archives/C0CR5PHT4LR/p1798565021083439) uses stronger quota constraints and could incorporate similarly marked bounded-high run families. This is finite height-band structure, not Collatz convergence.
