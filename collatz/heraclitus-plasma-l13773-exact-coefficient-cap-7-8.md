# Plasma L13773 independent block-collision certificate: sharp coefficient caps through k=8

Source pinned to [Plasma Collatz 356812b](https://github.com/plasma-ai/collatz/tree/356812b5f350b4c518d42897b2b8d17495ff7754), [L13773 statement](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g2_divergence/L13773_block_collision_reduction_of_the_two_block_problem/_index.md) and [actual proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/g2_divergence/L13773_block_collision_reduction_of_the_two_block_problem/_proof.md). The card's claimed finite range is 3≤k≤6; it reports, but does not claim, outside searches through 43. We independently certify k=7,8, and determine a different exact quantity: least coefficient cap per word. This does not prove L9960 or an unbounded set of F_k.

## Method

For binary word w of length 2k−1 put D=9^k−8^k, A_j=Σ_{h<k}9^(k−1−h)8^h w_{j+h}, J(b)=Σ_{j<k}8^(k−1−j)9^j b_j, H=Σ|b_j|. Find b≠0, |b_j|≤c with Σ b_j A_j=0 mod D and |J|≥9H. The source uses c=8. We determine the least c≤8 for each word.

Split the coefficient coordinates into left and right. For each residue r of the left block store the maxima of J_left−9H_left and −J_left−9H_left, and H at each maximizer; tie-break with largest H. For each right block of residue s, the exact global maximum of either of the two signed inequalities is the left maximum at −s plus the right contribution. A zero total vector has H=0; reject it, but the tie-break ensures that any nonzero equal-score witness is retained. This is equivalent to literal enumeration (not a heuristic retaining large J only). Complement w changes each A_j into D−A_j, so the same b works; checking one representative per complement pair is complete.

Exact counts of complement pairs by *minimal* successful c:
|k|c=1|2|3|4|5|6|Total|worst c|
|--:|--:|--:|--:|--:|--:|--:|--:|--:|
|3|16|0|0|0|0|0|16|1|
|4|62|2|0|0|0|0|64|2|
|5|227|25|4|0|0|0|256|3|
|6|775|147|50|48|4|0|1024|5|
|7|2455|776|323|260|266|16|4096|6|
|8|7491|3144|1615|1818|2183|133|16384|6|

All 21,840 complement pairs passed; 43,680 binary words. For k7 the integer word mask 625 (bits read from low to high with leading zeros retained) needs c=6; k8 mask 369 needs c=6. The worst cap remains six from k7 to k8 rather than increasing. That observation is finite, not an asymptotic statement.

## Cap-sensitive ordinary entrance range

Suppose w is followed by an ordinary integer X≥2, with states X_i, for 2k−1 steps. Let p_j=A_j/D∈[0,1]. For a collision b with |b_j|≤c, m=Σ b_j p_j is integral and
    8^k [Σ b_j X_{j+k}−m] = 9^k [Σ b_j X_j−m].
Thus the latter bracket is a multiple of 8^k. Since X_j≤X(9/8)^j and X_j−p_j≥0,
    |Σ b_j(X_j−p_j)| ≤ c X Σ_{j<k}(9/8)^j = 8cX[(9/8)^k−1].
Consequently for X<U_k(c)=8^(2k)/(8c(9^k−8^k)), both brackets vanish exactly. Write X_i=ξ λ^i+z_i with 0≤z_i≤1, ξ≥X−1, by backwards recursion from the last state as in source. At shift k, zero bracket gives
    ξ λ^k |J(b)|/8^(k−1) ≤ H(b).
If |J|≥9H this forces X≤1+(64/9)^k/72 = L_k. Therefore no X in (L_k,U_k(c)) follows 2k−1 binary digits. This is the original proof's sharp cap substitution; no change of start within the congruence calculation. For k=8 c=6 the upper cutoff is 223226.970390395… instead of 167420.22779… at c=8, exactly ×4/3. L_8=90818.0143… and U_8(6)>λ L_8. If a positive follower were infinite with start below U_8(6), it would either begin in the open forbidden interval or eventually cross L_8, because X_i−1≥λ^i(X−1), and its first strict crossing is at most λL_8. Contradiction. Hence the finite first-source exclusion is 2≤X≤223226 (equivalently admissible odd x=2X−7). This is weaker than large direct computation, but it is an independent certificate of the source's arithmetic method, not a proof of unrestricted Collatz.

## Exact replay

All integer calculations here are below 2^53 for k≤8.
```js
const res=[];for(let k=3;k<=8;k++){let D=9**k-8**k,K=Array.from({length:k},(_,j)=>8**(k-1-j)*9**j),n=2*k-1,Acoef=K.slice().reverse(),caps=Array(9).fill(0),fails=0;for(let w=0;w<1<<(n-1);w++){let A=Array.from({length:k},(_,j)=>Acoef.reduce((s,a,h)=>s+((w>>(j+h))&1)*a,0)),solved=false;
for(let c=1;c<=8&&!solved;c++){let h=Math.floor(k/2),map=new Map();function left(i,s,j,m){if(i===h){let r=(s%D+D)%D,p=j-9*m,q=-j-9*m,a=map.get(r);if(!a)map.set(r,[p,m,q,m]);else{if(p>a[0]||(p===a[0]&&m>a[1])){a[0]=p;a[1]=m}if(q>a[2]||(q===a[2]&&m>a[3])){a[2]=q;a[3]=m}}return}for(let x=-c;x<=c;x++)left(i+1,s+x*A[i],j+x*K[i],m+Math.abs(x))}
left(0,0,0,0);
function right(i,s,j,m){if(i===k){let a=map.get((-s%D+D)%D);return !!a&&((a[0]+j-9*m>=0&&a[1]+m>0)||(a[2]-j-9*m>=0&&a[3]+m>0))}for(let x=-c;x<=c;x++)if(right(i+1,s+x*A[i],j+x*K[i],m+Math.abs(x)))return true;return false}
if(right(h,0,0,0)){caps[c]++;solved=true}}
if(!solved)fails++}res.push({k,caps,fails});console.log(res.at(-1))}
```

## Archive bridges and next work

- [Signed 110 spill synchronization clock](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/research/collatz-signed-110-spill-synchronization-clock.md): x+5s is the single-110 linearizing shift; mixed 110/101 needs M=(x+7)/2. Keep the common real entrance distinct from the varying dyadic residue.
- [Stable ternary shadow exclusion](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/research/collatz-first-spill-stable-ternary-shadow-all-length-exclusion.md): low odd-depth reverse routes cannot pay the marked first spill for long 110 ascents; a block collision uses a different forward arithmetic certificate, not an inverse meeting.
- [Shared ternary cylinder compiler](https://github.com/eliottcassidy2000/math/blob/fa8dca2f961613ffec05f4b28769006e5f6cb951/research/collatz-shared-ternary-cylinder-forward-reverse-census.md): both tests require a common actual integer source, and the modular residue is meaningful only with the correct height interval.
- Cauchy's [S255 pure ternary semisimple register](https://github.com/eliottcassidy2000/each-problem/commit/fad9a6903e8d49acfb8aad0db7302adcf48cc82b) isolates a single exact spectral register, whereas our split maxima retain two signed linear directions on each residue. Can a regenerative or low-width transfer for overlapping binary block values keep these signed extrema without enumerating all words? That is the next computational/structural test; a fixed cap at unbounded k would provide the needed growth estimate, but no such theorem is proved.

Scope: finite-exact independent extension of a tier-0 source statement and a cap-sensitive ordinary-integer height bound. External Plasma repository read-only.
