# S90ay: addition in rapidity has an exact height-independent error

[Historical source](https://github.com/eliottcassidy2000/math/commit/ca6ff3dcadbccc91f4924b4af9889c0b61a2e0c6). For w(a)=½ log a, multiplication adds rapidities. Addition has the exact correction

    w(a+b) = max(w(a),w(b)) + ½ log(1+exp(−2|w(a)−w(b)|)).

Thus replacing addition by maximum undercounts by at most ½ log 2, with equality at equal inputs. More precisely a separation d between rapidities prices the error between exp(−2d)/4 and exp(−2d)/2, by x/2≤log(1+x)≤x for 0≤x≤1. For k inputs the same correction is ½ log of the sum of exp(−2d_i) measured from the maximum. If exactly j attain the maximum and all others are at least d lower, the error lies in [½ log j,½ log(j+(k−j)e^(−2d))].

Consequently the distinction between a unique winner and many tied winners is part of the next term. A tropical limit can discard that register, but finite comparisons cannot assume it vanished. This is a real-variable identity and does not use prime factorization as a computational oracle.