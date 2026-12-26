# Synchronized pairs: exact displacement autocorrelation and sharp first-hit span

Independent bounded follow-up to the supplied *Synchronized pairs* paper, [signed occupation certificate](https://github.com/eliottcassidy2000/each-problem/commit/4358d5efe00f9d64c45bebdcb3b49e57ebe9b722), and [smooth unequal-count coalescences](https://github.com/eliottcassidy2000/each-problem/commit/ba5e00b59ee6da8273e8697919446ad8211c6ad3). Here cumulative odd counts really tie, as required by synchronization.

For shortcut parity word w of length n with k odd steps let ρ(w)=Σ_{i odd}3^(# later odds)2^i. On the unique residue x≡−ρ3^(−k) mod2^n, T^n x=(3^k x+ρ)/2^n. For positive displacement d define C_n(d) as the number of canonical x residues mod2^n whose x and x+d are synchronized by time n. Since the parity word is residue-determined and the two slopes tie, this is well-defined on all positive lifts.

## Exact autocorrelation

Set P_(n,k)(z)=Σ_{|w|=n,#odds=k}z^ρ(w). Then
`
C_n(d)=Σ_k [z^(3^k d)] P_(n,k)(z)P_(n,k)(z^(-1)).
`
Indeed equality at a count tie requires ρ(w_x)−ρ(w_y)=3^k d. Conversely any such pair gives a full dyadic ray of actual positive pairs, because x≡−ρ(w_x)3^(-k) implies x+d≡−ρ(w_y)3^(-k). No residue is counted twice: parity words are bijective to residues. The exact recurrence is P_(n,k)=P_(n−1,k)(z)+z^(2^(n−1))P_(n−1,k−1)(z³) with P_(0,0)=1 and impossible counts zero. Equivalently group by equal k and ρ mod3^k; count positive pair differences in each class. In particular exact first-hit residue counts are A_n(d)=C_n(d)−2 C_(n−1)(d), since each earlier synchronized residue has precisely two lifts and synchronization persists. Neither identity supplies an all-deadline estimate.

## Sharp span

For n≥3 the largest possible displacement of a positive pair first synchronized at time n is
`
d_max(n)=(2^(n−1)−b_n)/3,
b_n=1 for n odd, 2 for n even.
`
No positive displacement synchronizes at n=1,2.

Proof: for k odds, ρ_min=3^k−2^k, ρ_max=2^(n−k)(3^k−2^k), by taking earliest/latest odd positions respectively. Thus for k≥2
`
d≤(2^(n−k)−1)(1−(2/3)^k)<2^n(2^(−k)−3^(−k))≤5·2^n/36.
`
The second bound decreases with k≥2. For n≥5 this is strictly below d_max; for n=3,4 use the first bound directly (n3: k2 max 5/9, k3 zero; n4: k2 max5/3, k3 max19/27, k4 zero). At k=1 the two intercepts are powers of2, must be equal modulo3, and the largest difference uses exponent n−1 and the least of its parity, 0 or1. It is realized by x≡−2^(n−1)3^(−1) mod2^n, y=x+d. The smaller root has its sole odd bit last, the larger root at position0 or1, so their counts cannot tie between the early and late odd steps. Before the first odd step the two roots undergo equal halving, remaining distinct. First synchronization is therefore exactly n. For n≥5 this recipe is unique and there is precisely one canonical root residue achieving the largest displacement. For k=0 distinct roots never meet. For n=1,2 same-count intercepts give no positive difference.

## Finite replay

Enumerated parity masks through n=11 and all equal-count intercept-bank pairs, with direct positive integer orbit verification for 5,897 pairs. Total by-time synchronized residue pairs across all positive d: 0,0,1,4,13,35,91,230,574,1425,3524; exact first-hit counts: 0,0,1,2,5,9,21,48,114,277,674; maximal d: 0,0,1,2,5,10,21,42,85,170,341.
```js
function T(x){return x%2n?(3n*x+1n)/2n:x/2n}
function inv(a,m){let t=0n,u=1n,x=m,y=a;while(y){let q=x/y;[x,y]=[y,x-q*y];[t,u]=[u,t-q*u]}return (t%m+m)%m}
let prev=new Map(),out=[],checks=0;for(let n=1;n<=11;n++){let N=1n<<BigInt(n),buckets=new Map,counts=new Map;for(let m=0;m<1<<n;m++){let z=0n,k=0;for(let i=0;i<n;i++)if(m>>i&1){k++;z=3n*z+(1n<<BigInt(i))}let a=3n**BigInt(k),key=k+":"+(z%a);if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push({k,z,a,m})}
for(let bank of buckets.values()){bank.sort((a,b)=>a.z<b.z?-1:a.z>b.z?1:0);for(let i=0;i<bank.length;i++)for(let j=i+1;j<bank.length;j++){let x=bank[j],y=bank[i],d=(x.z-y.z)/x.a;if(!d)throw 'same slope';let k=d.toString();counts.set(k,(counts.get(k)||0)+1);let s=((-x.z*inv(x.a,N))%N+N)%N+N,u=s,v=s+d,a=0,b=0,first=0;for(let t=0;t<n;t++){a+=Number(u%2n);b+=Number(v%2n);u=T(u);v=T(v);if(u===v&&a===b&&!first)first=t+1}if(u!==v||a!==b||!first)throw 'join';checks++;}}
let max=0n,firstTotal=0;for(let [d,c]of counts){let f=c-2*(prev.get(d)||0);if(f<0)throw 'monotonic';firstTotal+=f;if(f>0&&BigInt(d)>max)max=BigInt(d)}let target=((1n<<BigInt(n-1))-(n%2?1n:2n))/3n;if(n===1)target=0n;if(max!==target)throw 'max';out.push([n,[...counts.values()].reduce((s,x)=>s+x,0),firstTotal,max.toString()]);prev=counts}console.log({out,checks})
```

No claim every displacement below d_max admits synchronization, or that a fixed positive root eventually synchronizes. This is a sharp maximal span and exact coefficient-by-coefficient finite census. The paper's unrestricted large-deadline upper estimate remains open.
