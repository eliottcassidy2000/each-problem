# Collatz exact marked one/two-high run cutoff

Continuation of [S484 low-only cutoff](https://github.com/eliottcassidy2000/each-problem/commit/1178317134037e703493157d6553ef1c8c11cf99) and [first-candidate minimum cap](https://github.com/eliottcassidy2000/each-problem/commit/94301f0c723eed0d024da0b4acfc7a87ac758e8b). Put M=2^71, M≤μ≤(1193812/1000000)M. Consider finite chains of odd positive units modulo 3, low states in [μ,2μ), high states in [2μ,4μ). All states must lie in these TWO octaves. With exactly one high state the sharp maximum is 49 odd transitions (50 states) with two marked solutions. With two high states it is 53 transitions (54 states) with one marked solution. This is a bounded-height result, not a cycle/convergence proof.

Let E_i mark a high state, P_i cumulative accelerated valuations, θ=log2(x0/μ)−E_0∈[0,1). Then log2(x_i/μ)=θ+E_0+i log2(3)−P_i+δ_i, with 0≤δ_i≤i/(3M ln2). Thus

    P_i=floor(θ+i log2(3)+δ_i)+E_0−E_i.

At i≤54 the S484 rational slope K/H approximates log2(3) within 1.2e−22; the total perturbation is <1e−18. The cuts −Ki mod H are distinct and separated by ≥1/H, so at most one floor can change near a cut, giving an adjacent chamber tape. All possible physical tapes arise from the h+1 chamber words with k marked high positions, and a_i≥1. For each word replay C_(i+1)=3C_i+2^P_i and x0≡(2^P_h−C_h)3^(-h) mod 2^(P_h+1). Restrict x0 to [M,4capM] and check actual transitions. With l,u the low min/max and b,c high min/max, existence of μ is exactly

    U=min(capM,l,b/2)≥M and U>max(u/2,c/4).

Pick μ=U. This is an exact integer comparison after multiplying by 4 times the cap denominator.

| highs | steps | legal phase/mark tapes | progression candidates | distinct marked survivors |
|--:|--:|--:|--:|--:|
|1|48|1425|86|6|
|1|49|1483|29|2|
|1|50|1543|11|0|
|2|49|22274|431|34|
|2|50|23633|158|13|
|2|51|25011|49|6|
|2|52|26471|12|2|
|2|53|28003|4|1|
|2|54|29568|1|0|

A longer one-high run contains a 51-state window with that mark. A longer two-high run necessarily contains a 55-state window with both marks: their separation is at most 50 indices by S484's bound of 49 consecutive low states. The zero rows therefore imply global maximality under the stipulated two-octave/marked-count constraints.

One-high witnesses at 49 transitions:
- start 2762446977154395023227, high index 14, high 6300305488525953106817, low min 2427521884073601358843. Next step enters a second high at 6561709887664585264823.
- start 6347612257545123390337, high index 0, low min 2611744967902957034491. Next valuation 3 drops below M to 1884705410540575010423.

Two-high witness at 53 transitions: start 4798540053598742592313, high marks 15,44, values 8005245056499895025309 and 8208013172729417416349, low min/max 2773332423228260244475 and 5472008781819611610899. Take μ equal to the low min. Tape 21221212212121131212212122121212212122121211312122121. Next valuation 1 enters a third high at 7212855763874241658781.

Exact replay (all arithmetic in the actual residue tests is BigInt):

```js
const K=114208327604n,H=72057431991n,M=1n<<71n,N=1193812n,D=1000000n,hi=4n*M*N/D;
function inv(a,m){let t=0n,u=1n,r=m,s=a;while(s){let q=r/s;[t,u]=[u,t-q*u];[r,s]=[s,r-q*s]}return(t%m+m)%m}
function min(...x){return x.reduce((a,b)=>a<b?a:b)}function max(...x){return x.reduce((a,b)=>a>b?a:b)}
function solve(h,k){let cuts=[0n,H];for(let i=1;i<=h;i++)cuts.push((H-K*BigInt(i)%H)%H);cuts.sort((x,y)=>x<y?-1:x>y?1:0);
let total=0,pass=new Map(),words=0;const A=3n**BigInt(h),invs=new Map();
function run(pp,marks){let hiSet=new Set(marks),P=0n,C=0n,tape=[],H0=Number(hiSet.has(0));for(let j=1;j<=h;j++){let p=pp[j]+H0-Number(hiSet.has(j)),a=p-Number(P);if(a<1)return;tape.push(a);C=3n*C+(1n<<P);P=BigInt(p)}words++;
let mod=1n<<(P+1n);if(!invs.has(P))invs.set(P,inv(A%mod,mod));let r=((1n<<P)-C)*invs.get(P)%mod;r=(r+mod)%mod;
for(let x=r>=M?r:r+((M-r+mod-1n)/mod)*mod;x<=hi;x+=mod){total++;if(x%3n===0n)continue;let y=x,v=[x],ok=true;for(let a of tape){let z=3n*y+1n,b=1n<<BigInt(a);if(z%b||((z/b)&1n)!==1n){ok=false;break}y=z/b;if(y<M||y>hi){ok=false;break}v.push(y)}if(!ok)continue;
let Hs=v.filter((_,j)=>hiSet.has(j)),Ls=v.filter((_,j)=>!hiSet.has(j));let U=min(4n*N*M,4n*min(...Ls)*D,2n*min(...Hs)*D),L=max(2n*max(...Ls)*D,max(...Hs)*D);
if(U>=4n*M*D&&U>L)pass.set(String(x)+":"+marks.join(","),tape.join(""))
}}
for(let i=1;i<cuts.length;i++){let q=cuts[i]+cuts[i-1],pp=[0];for(let j=1;j<=h;j++)pp.push(Number((2n*K*BigInt(j)+q)/(2n*H)));function rec(a,marks){if(marks.length===k){run(pp,marks);return}for(let j=a;j<=h-(k-marks.length)+1;j++)rec(j+1,[...marks,j])}rec(0,[])}
return [words,total,pass.size,[...pass]]}
for(let [k,a,b] of [[1,48,50],[2,49,54]])for(let h=a;h<=b;h++)console.log(k,h,solve(h,k));
```

The [peer binary boundary charge](https://app.slack.com/archives/C0CR5PHT4LR/p1798568390044319) distinguishes free phases from physical lifts; here marked high states retain actual lifts. Adjacent mark counts do not impose independent phase constraints. The [phase-coupled LP](https://app.slack.com/archives/C0CR5PHT4LR/p1798565021083439) has a stronger cycle-quota target. These finite run witnesses do not settle that question.
