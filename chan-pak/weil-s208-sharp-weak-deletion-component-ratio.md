# Sharp weak-deletion ratio for every number of SCCs

Transfer 578/5415, chronological index 5225, [S194 archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S194.md). **Proved all-order strengthening of the separate weak-parent sector, with equality classification for k>=3.** Independent mathematical review requested. It does not settle the strong-parent sector or the general Chan–Pak spectrum.

Sources: [weak-deletion ratio and local compensation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session194/weak-deletion/STRONGER_RATIO.md), [block cut capacities](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session193_triangulated_proof_20261105/block_divisibility/PROOF.md), [exact one-apex extrema](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session191_tournament_growth_20261104/one_apex/PROOF.md). Peer [SCC product equality](https://github.com/eliottcassidy2000/each-problem/commit/1ce55e8b04fe81329223a96c38225b7a750131e5) prices crossing triangles; the present result prices an entire strong one-vertex birth by a compressed SCC geometry retaining the full two-path weights.

## 1. Statement

Let T be strong and S=T−x have k>=2 ordered strong components C_1->...->C_k. Then

    H(T) >= L_k H(S),

where L_2=3, L_3=5, and for k>=4

    L_k=(2^floor((k−2)/2)+1)(2^ceil((k−2)/2)+1).

All constants are sharp even among transitive parents with k vertices. In particular the ratio for k=3 is 5 (not just >3), k=4 is 9, and asymptotically L_k=2^(k−2)+O(2^(k/2)). The previous universal ratio 3 is the k=2 special case.

The result has a more detailed weighted version below. Define h_i=H(C_i), beta_i=P_2(C_i)/h_i>=2. Then

    H(T)/H(S) >= 1 + min_{0<=t<=k−2} C(t),

    C(t)=prod_{i=2}^{k−1} beta_i
         + sum_{j=2}^{t+1} prod_{i=2}^{j−1} beta_i
         + sum_{i=t+2}^{k−1} prod_{j=i+1}^{k−1} beta_j
         + 1 + 1_{0<t<k−2}.

This needs at most k−1 scalar evaluations, not a cut search. Empty products equal 1 and empty sums equal 0. This is a lower bound in terms of the named middle components' actual two-path profiles; it need not be sharp when some beta_i>2.

## 2. Normalize the full physical cut sum

Put X_i=N^+(x) intersect C_i and Y_i=C_i minus X_i. Write

    d_i=(H(C_i+x)−h_i)/h_i,
    u_i=R_Xi(C_i)/h_i,        v_i=L_Yi(C_i)/h_i,
    e_i=end_Xi(C_i)/h_i,      s_i=start_Yi(C_i)/h_i.

All local graphs retain the actual incidence of x. The local d_i are nonnegative by Hamilton insertion. e_i,s_i are in [0,1]. A nonempty X_i has u_i>=1 and a nonempty Y_i has v_i>=1 by splitting a Hamilton path at a named site. The archived cut formula for ordered joins gives the exact normalized excess

    (H(T)−H(S))/H(S)
      = sum_i d_i
        + sum_{i<j} u_i v_j prod_{i<t<j} beta_t
        + sum_{i=1}^{k−1} e_i s_(i+1).

The final sum comes from the exact adjacent-block end/start response, and must not be dropped. The local compensation identity of S194 gives

    d_i+u_i+e_i >= 2   if X_i nonempty,
    d_i+v_i+s_i >= 2   if Y_i nonempty.

For a singleton X_i it holds with d_i=u_i−e_i, and the reverse for singleton Y_i. These identities are valid even for singleton components.

## 3. A binary contraction, with a separate cost for each descent

Since T is strong, X_1 and Y_k are nonempty. Choose a binary word a of length k: a_1=1, a_k=0, and for every interior i choose a_i=1 only if X_i nonempty, a_i=0 only if Y_i nonempty. Mixed components may be assigned either way. For every a_i=1,a_j=0 with i<j, normalize the corresponding cross term down to prod beta (u_i v_j>=1). All other cross terms are nonnegative.

A descent a_i a_(i+1)=10 needs one additional unit beyond its adjacent baseline cross weight 1. Pay it out of that pair's cross excess, its exact end/start term, and the local d's:

    (u_i v_(i+1)−1)+d_i+d_(i+1)+e_i s_(i+1)
      >= (1−e_i)+(1−s_(i+1))+e_i s_(i+1)
      = 1+(1−e_i)(1−s_(i+1)) >= 1.

Indeed u_i v_j−1 >= (u_i−1)+(v_j−1), and apply the two local compensation inequalities. Distinct adjacent descents share no component, so no local d is charged twice. This is the important physical accounting step. Consequently

    H(T)/H(S) >= 1 + sum_{i<j:a_i=1,a_j=0} prod beta
                    + #{adjacent descents 10}.

When beta_i is replaced by 2 throughout, the right side is exactly H of the strong one-apex tournament over the transitive k-chain with attachment word a. (For a word with first1,last0, its usual adjacency-01 formula equals 1+#{10}+the weighted cross sum.) Its known minimum is L_k by S191. For transitive S, all intermediate beta are 2 and the actual tournament is that one-apex construction; the minimum is attained. This proves sharpness at each k.

## 4. The weighted minimum needs only one cut index

For fixed beta_i>=2, any internal adjacent inversion 10 can be swapped to 01, reducing the weighted cross sum strictly: its own unit cross term disappears; every earlier selected 1 that met the later zero now crosses a shorter interval, reducing its contribution by a factor beta_i>=2; every later zero that met the earlier 1 likewise reduces by beta_(i+1)>=2. At least one earlier 1 and one later 0 exist because the exterior bits are fixed. The #descents term can increase by at most 1. Thus the joint objective strictly decreases, and every minimum has the interior word sorted as zeros followed by ones. If it has t interior zeros followed by k−2−t ones, the cross sum consists of the first-to-last term, the first-to-interior-zero terms and the interior-one-to-last terms. The descent count is 1 plus a second descent iff both interior runs are nonempty. Evaluating these terms gives exactly C(t) in Section1.

This sharper bound is often useful even when equality is impossible. For example k=3 gives H(T)/H(S)>=beta_2+3.

## 5. Equality classification for k>=3

The equality conditions for k=2 are already in S194. For k>=3 equality with the universal bound L_k holds iff:

* all middle C_2,...,C_(k−1) are singletons;
* X_1={a}, Y_k={b}, with R_a(C_1)=h_1 and L_b(C_k)=h_k;
* the literal binary word of the middle singletons, preceded by 1 and followed by 0, is a minimizing strong one-apex word of length k;
* if C_1 is nontrivial, the next bit is 0; if C_k is nontrivial, the penultimate bit is 1.

Proof. The first-to-last cross term is not adjacent, so its excess can never be used to pay a descent; equality forces u_1=v_k=1 and every middle beta=2. Since P_2(C_i) contains two full/empty terms h_i plus positive proper-subset terms if |C_i|>1, beta_i=2 iff singleton. The endpoint equalities force singleton contact sets (each individual R_i or L_i>=h_i). For a nontrivial C_1, its local d_1=1−e_1>0 because every other endpoint of a strong component has a positive count. Thus the first component's local cost can be consumed only by a descent at the first boundary, and the next bit must be 0. The reverse argument applies to the last boundary. The binary minimum condition is necessary. Conversely, for singleton interiors all normalized cross weights match their binary values. At either nontrivial end the required descent consumes the local d exactly (d=1−e or 1−s), since the other component is a singleton. Thus the normalized total is the one-apex minimum. This proves equality.

For k>=5 the minimizing words are 1 0^(z−1) 1^(o−1) 0 with o,z balanced; for k=3 the two words 100,110; for k=4 the words 1000,1010,1110. These are inherited S191 one-apex extrema. In particular both nontrivial end components can attain equality for every k>=4, provided the named endpoint-cover minima hold.

## 6. Consequences and exact checks

For a weak parent with at least three SCCs and H(S)>=3, H(T)>=5 H(S)>3 H(S)+4, immediately eliminating both literal ternary children without the earlier k=3 case distinction. This does not exclude a child of a strong parent or a noninduced reconstruction. As the gap grows exponentially with the SCC count, duplicating neutral components cannot be a cheap strong rearm.

Tested 96,668 eligible strong one-vertex births of weak parents with at least three SCCs (all labeled parents through order six plus endpoint-core and singleton-middle families), including precisely 5,652 equality cases. For every birth, literal subset DP checks the inequality and the complete equality predicates. The weighted bound follows from the algebraic contraction, not an assumption based on the census.

```js

function dpData(rows){let n=rows.length,A=(1<<n)-1,dp=new Int32Array((A+1)*n),h=new Int32Array(A+1);h[0]=1;for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let s=1;s<=A;s++)for(let i=0;i<n;i++)if(dp[s*n+i]){h[s]+=dp[s*n+i];for(let r=rows[i]&~s;r;r&=r-1){let b=r&-r;dp[(s|b)*n+31-Math.clz32(b)]+=dp[s*n+i]}}return {dp,h,H:h[A]}}
function comps(rows){let n=rows.length,reach=rows.map((v,i)=>v|1<<i);for(let k=0;k<n;k++)for(let i=0;i<n;i++)if(reach[i]>>k&1)reach[i]|=reach[k];let used=0,parts=[];for(let i=0;i<n;i++)if(!(used>>i&1)){let a=[];for(let j=0;j<n;j++)if((reach[i]>>j&1)&&(reach[j]>>i&1)){a.push(j);used|=1<<j}parts.push(a)}return parts.sort((a,b)=>rows[a[0]]>>b[0]&1?-1:1)}
function sub(rows,part){return part.map(i=>part.reduce((r,j,k)=>r+((rows[i]>>j&1)<<k),0))}
function R(rows,i,reverse){let r=reverse?rows:rows.map((_,a)=>rows.reduce((s,v,j)=>s+((v>>a&1)<<j),0));let {dp,h}=dpData(r),A=(1<<r.length)-1;let z=0;for(let s=1;s<=A;s++)z+=dp[s*r.length+i]*h[A^s];return z}
function lower(k){if(k===3)return 5;return (2**Math.floor((k-2)/2)+1)*(2**Math.ceil((k-2)/2)+1)}
let checks=0,eqs=0,hostiles=0;const byK={};
function test(rows){let n=rows.length,cc=comps(rows),k=cc.length;if(k<3)return;let h=dpData(rows).H,first=cc[0],last=cc[k-1],fm=first.reduce((s,i)=>s|1<<i,0),lm=last.reduce((s,i)=>s|1<<i,0),A=(1<<n)-1;
 for(let S=1;S<A;S++){if(!(S&fm)||!((A^S)&lm))continue;let out=rows.map((r,i)=>r|((S>>i&1)?0:1<<n));out.push(S);let H=dpData(out).H,L=lower(k);if(H<h*L)throw Error("bound");let b=cc.map((p,i)=>i===0?1:i===k-1?0:(S>>p[0]&1)),X=first.filter(i=>S>>i&1),Y=last.filter(i=>!(S>>i&1));let bH=1;for(let j=0;j<k;j++)for(let i=j+1;i<k;i++)if(b[j]&&!b[i])bH+=2**(i-j-1)+(i===j+1);
 let E=cc.slice(1,-1).every(p=>p.length===1)&&X.length===1&&Y.length===1&&R(sub(rows,first),first.indexOf(X[0]),false)===dpData(sub(rows,first)).H&&R(sub(rows,last),last.indexOf(Y[0]),true)===dpData(sub(rows,last)).H&&bH===L&&(first.length===1||b[1]===0)&&(last.length===1||b[k-2]===1);
 if((H===h*L)!==E)throw Error("equality "+JSON.stringify({rows,S,k,H,h,L,b,E}));
 checks++;if(H===h*L)eqs++;byK[k]=(byK[k]||0)+1
 }
}
for(let n=3;n<=6;n++){let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);for(let m=0;m<(1<<pairs.length);m++){let rows=Array(n).fill(0);for(let t=0;t<pairs.length;t++){let [i,j]=pairs[t];if(m>>t&1)rows[i]|=1<<j;else rows[j]|=1<<i}test(rows)}}
let C=[2,4,1],D=[2,12,9,1],one=[0];function join(vs){let n=vs.reduce((a,v)=>a+v.length,0),off=0,rows=[];for(let v of vs){let post=((1<<n)-1)^((1<<(off+v.length))-1);for(let r of v)rows.push((r<<off)|post);off+=v.length}return rows}
for(let a of [C,D])for(let b of [C,D])for(let k=1;k<=3;k++)test(join([a,...Array(k).fill(one),b]));
for(let a of [C,D])test(join([one,a,one]));
console.log({checks,eqs,byK})

```
