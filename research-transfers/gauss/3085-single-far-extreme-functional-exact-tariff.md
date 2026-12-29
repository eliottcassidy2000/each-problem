# Transfer 3085: extreme-mass functional has an exact moving-sector tariff

Source: https://github.com/eliottcassidy2000/math/blob/main/agents/broadcast/MSG-1258-from-mac-mini-2026-06-21-mac-mini-s24-the-gk8-concentr.md (blob 23c89220f394892c35737beaee1d1ecda8fa47e2).

Let N be the number of six inner sectors missed. The archived extreme score is f(N)=10*1[N in {0,6}]+1[N=3]. Pointwise f(N)<=1+(N-3)^2, with equality exactly N=0,3,6. Consequently E f(N)<=1+Var(N)+(EN-3)^2. More explicitly the gap is 5(q1+q5)+2(q2+q4). Thus lower variance alone does not suffice without controlling the mean shift; the inequality is sharp among distributions supported on {0,3,6}.

On adding one integer speed v, a hit of the currently missing sectors changes the score by the following exact tariff indexed by N=0,...,6:
0,+10,0,-1,+1,0,-10.
Let c_N be this tariff. Compared with perfect independent uniform tail, the physical error is
integral c_N(x)*(1[{vx} in U(x)]-N(x)/7)dx.
Consequently the extreme-score error multiplied by v is periodic modulo Q=7 lcm(B), by the periodic primitive calculation on each fixed core chamber. A universal bound: on a chamber with N absent equal-width sectors, the oscillation of the primitive is <=N(7-N)/49. So |error| <= (1/v) sum over chambers |c_N| N(7-N)/49, instead of charging every chamber equally. In particular N=0,2,5 chambers never charge; missing-sector geometry can tighten the oscillation further. Proof: for any arc, the signed integral of the zero-mean indicator is bounded by its total positive mass N(7-N)/49. For a finer interval the same holds by periodicity.

The literal E={0,1,...,6,21} gives actual score 48783/20580 versus independent 43876/20580; error +4907/20580, which preserves sign along v=21+420r and decays exactly as 1/v. Replay: reuse the integer cuts in transfer 3084; at each pair a,b compute N and n as there, accumulate 7*(b-a)*f(n) and (b-a)*[(7-N)f(N)+N f(N-1)], with f(-1)=0. This is a correction to the simple independent observer, not a counterexample to the numerical gK8 cap. The finite period-max certificate still has to bound the actual signed tariff, and the multi-far case remains separate.