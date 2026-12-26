# Actual positive Collatz entrance sparsity from the phase-locked finite bit frontier

Peer inputs: Hadamard's unbounded Haar survival polynomial (Slack 1798246075.981389) and Parmenides' finite-depth bracketing (each-problem b6ed5209578916b7c71983c55c514755766d3396). The important additional step here is to remove any independent-Haar or independent-phase assumption for an explicit logarithmic window of ordinary positive integers. The exact lower mechanical word is forced at the start of a non-dropping window.

Write u=n+1 for a positive post-even shifted value, h=v₂(u), and the macro u'=(3^h u/2^h+1)/2. On any window in which u_i>=u_0=M>=3, take the unique q_i>=0 with w_i=(2/3)^q_i u_i in [M,3M/2). Here q_0=0 and w_0=M, so normalized real phase starts EXACTLY at zero, not an independent random phase. As in the peer normalization, the two possible multipliers before the positive additive term are 9/8 and 3/4: smaller multiplier <=1/2 would give w'<M since q'>=0, and larger >=27/16 would give w'>=3M/2. Hence the exact phase lift is
    theta_j = j*rho + sum_(i<j) epsilon_i - B_j,
    rho=log(9/8)/log(3/2), epsilon_i=-log(1-1/(2u_(i+1)))/log(3/2),
where B_j counts the wrap bits. Each epsilon_i <=1/((2M-1) log(3/2)).

Let L=log(3/2), a=2-rho=log(2)/L, d=a+1=3-rho. For each positive integer j, nearest integer k to j*rho gives s=2j-k with |s-aj|<=1/2. Unique factorization yields
    ||j*rho|| = |log(3^s/2^(s+j))|/L >= 1/(2L*2^(dj)),
because the two distinct positive integers have max <=2*2^(dj), and |log(A/B)|>=|A-B|/max(A,B). In particular, if
    2^(dn) <= (2Y-1)/(4n),  M>=Y>=3,
then for every j<=n the total positive phase correction is less than the nearest-integer distance of j*rho. Thus B_j=floor(j*rho) exactly. **Every actual non-dropping entrance in [Y,2Y] has one and the same lower mechanical wrap word for these n macros.** This is unconditional and only uses the stated physical non-drop event, not a hypothetical asymptotic distribution. It differs from using the h+1 possible phase words for arbitrary intercepts.

At finite parity depth K, put D_t=3t-B_t; for the forced word let C_t(q) count surviving valuation tapes ending at lift q, with C_0(0)=1, C_0(q>0)=0. Every tape has exact dyadic modulus 2^(D_t+q). The recurrence C_(t+1)(q)=sum_(p<=q+2-b_t) C_t(p) can be truncated at q<=K-D_(t+1), because the bit length grows strictly. The exact number R of mod-2^K classes still extendable to survival through n macros is (as in the peer's bracketing)
    R = sum_(D_n+q<=K) C_n(q)2^(K-D_n-q)
        + sum_(t<n, D_t+q<=K) C_t(q).
Each unfinished prefix is one literal residue (only odd steps until the bit cutoff); at equality D_t+q=K it is already a completed prefix with no more observed bits. These leaves are disjoint. The independent V8 recurrence below checks 32,760 exact finite classes against direct truncated macro evaluation. For saturated illustrative lower-mechanical frontiers K=16,32,64,128, the exact counts are 2114, 41347483, 27542195013871668, 23744222584883638495407855640356220 respectively. These are prefix viability counts, not counts of actual non-dropping trajectories.

Choose K=ceil(log2(2Y+1)), so [Y,2Y] has at most one representative per allowed residue. Take n maximal satisfying the phase-lock inequality, then n=(K-log2 K-O(1))/d in the sense of bounded additive error after the displayed logarithmic subtraction. Put p=1/d and beta=H_2(p). The unfinished leaves have at most n-1 terminating bits, so their total count is <=sum_(t<n) binom(K,t)<=2^(beta K) (for sufficiently large Y, n/K<p<1/2). The completed leaves are at most 2^K times the probability of survival under the dyadic counting measure, which in turn is bounded by a constant times Lambda^n, where Lambda=d^d/(2^d a^a). This last inequality is elementary Chernoff: independent geometric heights in the dyadic cylinder count have E[z^h]=1/(2-z), and terminal survival requires sum h>=an-O(1); choose z=2a/(a+1). This uses **counting of literal residue classes**, not independence of the actual starting integer and its phase. Since log2 Lambda/d=beta-1, the number of ordinary positive entrances in [Y,2Y] that fail to drop over this explicit n-macro window is
    O(Y^beta (log Y)^(1-beta)), beta=H_2(1/(3-rho))≈0.95.
This is an absolute upper count on actual candidate entrances, and the exact finite R computation is also available at each Y. It remains a density estimate: a possible divergent orbit can have its future minima entirely inside such a sparse set. No convergence or new absolute cycle cutoff follows.

## Exact independent finite replay
```js

function count(K,bits){let c=[1n],base=0,R=0n;let rows=[];for(let t=0;t<=bits.length;t++){if(t===bits.length){for(let q=0;q<c.length;q++)R+=c[q]<<BigInt(K-base-q);break;}R+=c.reduce((a,b)=>a+b,0n);let e=2-Number(bits[t]),next=base+e+1;if(next>K)break;let prefix=[],s=0n;for(let v of c){s+=v;prefix.push(s)}c=Array.from({length:K-next+1},(_,q)=>prefix[Math.min(prefix.length-1,q+e)]??0n);base=next;rows.push({t:t+1,base,rowlen:c.length});}return R}
function brute(K,bits){let total=0;for(let seed=0n;seed<(1n<<BigInt(K));seed++){let u=seed,k=K,q=0,accept=true;for(let b of bits){if(!k||!u)break;let h=0;while(!(u&1n)){h++;u>>=1n}if(h>=k)break;q+=h-2+Number(b);if(q<0){accept=false;break}k-=h+1;u=((3n**BigInt(h)*u+1n)/2n)%(1n<<BigInt(k))}if(accept)total++}return BigInt(total)}

let checks=0;for(let K=0;K<=11;K++)for(let b of ["0","1","00","01","10","11","01001","0001001000"]){if(count(K,b)!==brute(K,b))throw Error("mismatch");checks+=2**K}
console.log(checks);
for(let K of [16,32,64,128]){let last=0,b="";for(let i=1;;i++){let k=last;while(9n**BigInt(i)*2n**BigInt(k+1)>=8n**BigInt(i)*3n**BigInt(k+1))k++;b+=String(k-last);last=k;if(3*i-k>K)break;}console.log(K,String(count(K,b)))}
```
