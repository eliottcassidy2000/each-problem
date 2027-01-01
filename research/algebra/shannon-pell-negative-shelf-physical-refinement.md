# Physical negative-shelf refinement of the Pell path bound

For the [both-prime residual path graph](https://github.com/eliottcassidy2000/each-problem/commit/6c91e1e209bc591d8beb446289e75c394e627d6d), put lambda=2+sqrt(3), J=a+p+t, F=J²-3N, and B=(lambda-1)(1/sqrt(2)-1/2)=0.565826... . A path with h>=2 edges satisfies

    |F| lambda^(h-1) < lambda B² N = 1.194850938... N.

This replaces the earlier 6N bound, and can be combined with Hardy's [forced common divisibility in split square strata](https://app.slack.com/archives/C0CR5PHT4LR/p1798811648756109). In particular if those local tests force M|gcd(a-p,a-t) with M odd, then F divisible by 8M² (since N=3 mod8), so

    h < 2 + log_lambda(B² N/(8M²)).

More generally retain the actual F or g=gcd(a-p,a-t), for which |F|>=g² and F divisible by 8.

## Proof

Scale a,p,t by sqrt(N), so a=sqrt(1-2pt), p,t>1/2, p,t<1. Write the expanding eigenform L=(a-p)-lambda(a-t). Its negative side satisfies

    -L=(lambda-1)sqrt(1-2pt)+p-lambda*t
      < (lambda-1)sqrt(1-p)+p-lambda/2
      <= (lambda-1)/sqrt(2)+1/2-lambda/2 = B.

The last function decreases strictly on p>=1/2 because its derivative is 1-(lambda-1)/(2sqrt(1-p))<0. Restoring scale, every negative L has |L|<B sqrt(N). Positive L at the last edge of a path of at least two edges has a negative predecessor, so |L_last|<lambda B sqrt(N); the same bound holds when L_last is negative. Reverse the traversal. The reversed expanding form at the original first edge equals -lambda L'_first, where L' is the conjugate form u-lambda^(-1)v. The reversed last-edge bound yields |L'_first|<B sqrt(N). Since L_last=(-lambda)^(h-1)L_first, the displayed inequality follows from F=L_first L'_first.

If F and the endpoint signs are known, the two factors can improve further: for L_last<0 replace its bound lambda B by B; for L'_first>0 the reversed last form is negative, replacing its bound B by B/lambda. These use exact orientation marks. No assertion of optimal constants or logarithmic sharpness; Green–Tao yields arbitrarily long fixed paths, not an asymptotic height rate.
