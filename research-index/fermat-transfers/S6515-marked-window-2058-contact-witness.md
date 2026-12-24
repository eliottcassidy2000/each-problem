# Sparse Ramanujan window rejection with 2058 fixed contacts

Chronological transfer S6515. [Pinned archive source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/moore57_ramanujan_marked_window_20261201/README.md).

Use the source's exact three-versus-54 translation panel, t=0,...,54 excluding31, shifts 0,t,2t+[t≥28] mod56. It rejects using 2,142 actual contacts and the periodic probe (2w,−w(x−1),−w(x−1)), w=+1 at x=0 mod8, −1 at x=4 mod8, 0 else. Improve by changing relative amplitudes and selecting the actual largest-energy columns. Take f=(3w,−w(x−1),−3w(x−1)). It has squared norm 14(9+1+9)=266 and each source branch has exactly14 nonzero slots. Omit the five opposite branches t=35,39,43,47,51 in addition to the already absent31. For each retained branch t the squared output norm is
7 Σ_{y=0}^7 [3w(y)−w(y−t−1)−3w(y−2t−[t≥28]−1)]².
All sums are exact integers. Summed over the 49 retained branches they give14966, so 225·266−4·14966=−14. Mark the destination of all 42 nonzero source slots in each of these 49 branches; that's 2058 actual contacts. Unmarked branches only add nonnegative energy, so the cut violates the Moore square-window. No spectral assumption on its missing contacts is needed. Exact amplitude grid 1≤a,b,c≤12 with both negative shifted components found no certificate using ≤48 whole opposite branches in this restricted probe family, but no global minimum of contact count is claimed. This sharpens the prior witness by 84 contacts without changing the Ramanujan/triangle-free/determinant-square separation.
Replay:
```js
const w=x=>((x%8+8)%8===0?1:(x%8+8)%8===4?-1:0);
let E=0,k=0;for(let t=0;t<=54;t++)if(![31,35,39,43,47,51].includes(t)){k++;for(let y=0;y<8;y++){const f=3*w(y)-w(y-t-1)-3*w(y-2*t-(t>=28?1:0)-1);E+=7*f*f;}}
if(k!==49||E!==14966||225*266-4*E!==-14)throw Error("witness")
```
This is only a certificate for a particular partial board, conditional as a Moore rejection criterion, not general nonexistence.
