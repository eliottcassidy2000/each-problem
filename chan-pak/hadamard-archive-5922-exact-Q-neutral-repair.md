# Exact Q-neutral one-apex repair: universal +6 obstruction threshold, uniform +12 family

Source: [S5922 scattered reads and opposed high moves](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/scattered_reads_exact_repair_atlas_20261208/README.md). It supplies the two-switch +2 and identifies a tentative six-repair Q cancellation with unproved additivity. We can bypass that tentative gluing with an actual two-arc pair at every size of one parity, and identify why +2 is impossible in the *entire* one-apex architecture, not only the mirrored two-switch design.

The source one-apex spine word w of length n encodes A=apex beats vertex, B=reverse, and begins A/ends B for strength. C_w(t)=Σ_{i<j,A_i,B_j} t^(j−i−1), a_w reversed A word, b_w B word. Use
```
H=1+C_w(2)+C_w(0),
Q=2^(n+1)+2^(n−1)(C_w(3/2)+C_w(1/2)).
```
Here Q is ordered two-slot path cover count with empty slots allowed (equivalently sum_{S} H(T[S])H(T−S), H(empty)=1).

## 1. An all-order congruence obstruction

Reduce Q modulo3: 3/2=0, 1/2=2. Since 2^(n+1)=4·2^(n−1),
```
Q ≡ 2^(n−1)(4+C_w(0)+C_w(2)) ≡ 2^(n−1)H mod3.
```
Thus any same-n Q-neutral move has ΔH≡0 mod3, and Hamilton counts are odd, so ΔH∈6Z. This immediately excludes every same-order one-apex +2 (regardless of changed arcs, symmetry, or nested slots) while Q is frozen. It is sharp: length11 words AABBAAABBAB and AAAABBABAAB have respectively H=1147,1141 and Q=160624 for both. A literal subset DP verifies both H and Q. First Q-neutral unequal H in this architecture appears at n8, from ABABABAB vs AAABAAAB, H=117,129, Q=5268. The first gap6 is n11 in the exhaustive check. The congruence need not hold for mixed module/non-one-apex construction, or for a pair with different spine parity.

## 2. Two physical arcs, exactly Q-neutral +12 at all odd spine lengths ≥11

Let
```
v_plus  = AABBBABBBAB  (H=1153)
v_minus = AABABABABAB  (H=1141).
```
They differ at just positions 3 and 7 (zero-based), and their symmetric port polynomials a+b agree exactly. Explicitly Δa=−t³−t⁷, Δb=t³+t⁷, and
```
ΔC=t⁵−t⁴−t²+2t−2.
```
Then ΔC(2)+ΔC(0)=14−2=12, and ΔC(3/2)+ΔC(1/2)=0 by rational evaluation. Both actual Q=160240. This is a direct repair of the source's requested Q cancellation rather than pretending six independent local moves add.

Take ANY nonempty prefix u beginning in A; let w be reverse-complement of u. Put U_±=u v_± w. All are strong, same named length, and
C_(uv w)=C_u+C_v+C_w+a_u b_v+a_u t^|v| b_w+a_v b_w.
Since b_w=a_u and Δa+Δb=0, the cross terms in the difference vanish identically as polynomials. Therefore ΔC_(U)=ΔC_v, no mixed terms left. It follows that ΔH=12 and ΔQ=0 for every such u. Include the empty prefix as the original n11 core. Same two literal arcs change at every size. Furthermore the symmetric port polynomial of the padded pair is still identical, since the paddings have equal lengths, so the construction can be recursively embedded without a growing difference. This is an all-order strong **even tournament size** ≥12 family; not a universal target-count selector.

For comparison, exact mask census with both Q and a+b fixed first finds unequal H at spine length11, minimum positive gap12. Through n22, every odd n≥11 has gap12, even n≤18 has no unequal H, n20/22 have smallest gap156. These finite minima do not establish an all-size symmetric-boundary obstruction to +6. They do show why the relaxed absolute Q-neutral gap6 and the recursively embeddable +12 are genuinely different achievements.

## 3. Exact search and physical replay

The recurrence uses prefix A readings at 2,3/2,1/2 with powers of2 cleared; exact integer values through n22 fit safe machine integers. For each B, a2+lastA adds to H; (a3+a1)2^(n−1−j) adds to Q minus common 2^(n+1). Compare all words with the same Q, optionally filtering on symmetric port signature.
```js
function scan(n,sym){let mp=new Map,min=Infinity,wit=null,diff=0;let P=Array.from({length:n+1},(_,j)=>2**j);const sig=x=>{let m=0;for(let i=0;i<n;i++)m+=((x>>>i&1)+(1-(x>>>(n-1-i)&1)))*3**i;return m};function rec(j,w,h,q,a2,a3,a1,lastA){if(j===n){let row=mp.get(q);if(row===undefined){mp.set(q,[h,w]);return}let list=Array.isArray(row[0])?row:[row];for(let [hh,ww] of list)if(h!==hh&&(!sym||sig(w)===sig(ww))){diff++;let gap=Math.abs(h-hh);if(gap<min){min=gap;wit={h,w,hh,ww,q:q+2**(n+1)}}}if(list.length===1&&row===list[0])mp.set(q,[row,[h,w]]);else list.push([h,w]);return}if(j<n-1)rec(j+1,w|1<<j,h,q,2*a2+1,3*a3+P[j+1],a1+P[j+1],1);if(j>0)rec(j+1,w,h+a2+lastA,q+(a3+a1)*P[n-1-j],2*a2,3*a3,a1,0)}rec(0,0,1,0,0,0,0,0);return{n,count:2**(n-2),diff,min:isFinite(min)?min:null,wit}}
for(let n=4;n<=11;n++)console.log(scan(n,false));
for(let n=8;n<=22;n++)console.log(scan(n,true));
function hq(w){let n=w.length+1,z=n-1,adj=Array(n).fill(0);for(let i=0;i<z;i++){for(let j=i+1;j<z;j++)adj[i]|=1<<j;if(w[i]==="A")adj[z]|=1<<i;else adj[i]|=1<<z}let N=1<<n,dp=new Float64Array(N*n),H=new Float64Array(N);H[0]=1;for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(dp[s*n+i]){let f=dp[s*n+i];H[s]+=f;for(let x=adj[i]&~s;x;x&=x-1){let j=31-Math.clz32(x&-x);dp[(s|1<<j)*n+j]+=f}}let Q=0;for(let s=0;s<N;s++)Q+=H[s]*H[(N-1)^s];return[H[N-1],Q]}
for(let w of ["AABBBABBBAB","AABABABABAB","AABBAAABBAB","AAAABBABAAB","ABABABAB","AAABAAAB"])console.log(w,hq(w));
```
Three historical roots: exact opposed Heisenberg switches in S5922, earlier S5913 preserved two-run factor rectangles, and S5916 one-boundary overlap cancellation. Fermat S6003's integral slot gcd distinguishes fixed-order parity; here the third-root modular shadow is literal evaluation at 3/2 and1/2. Littlewood's S185 interior volume fence and S186 twin-contact reader suggest next preserving the actual same symmetric Q boundary when multiple modules replace the transitive spine. No universal Chan–Pak coverage or extra named-port recovery is implied.
