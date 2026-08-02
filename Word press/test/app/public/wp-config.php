<?php
/**
 * The base configuration for WordPress
 *
 * @package WordPress
 */

// ** Database settings ** //
define( 'DB_NAME', 'local' );
define( 'DB_USER', 'root' );
define( 'DB_PASSWORD', 'root' );
define( 'DB_HOST', 'localhost' );
define( 'DB_CHARSET', 'utf8' );
define( 'DB_COLLATE', '' );

/** Authentication Unique Keys and Salts. */
define( 'AUTH_KEY',          'k|gBnL5dT+fL_BQ34i9V)X)cr0*qV-HA:1c0RP0+i~@AjPwU7H?OL*~b&*T@w5Ue' );
define( 'SECURE_AUTH_KEY',   'd=oEqulq)4rRRR4b?Xqo~-bQ_HPipVs0<!&h|7U<bY;GbFAyvX$PdBLUCY7tF_{u' );
define( 'LOGGED_IN_KEY',     '<yi.i4rn,,c*sb[hD/yZuebzokd7-q1TE`fK1wTaH?4j^m/@m%k|={s|]nhBiu4(' );
define( 'NONCE_KEY',         'nn)H8Q*+<{/}zu&,7_>twP7s(xp7cUwOOC6fQdh$6?!]2rO<I]z:qzU<=akzT[-$' );
define( 'AUTH_SALT',         'gl!s7K`$>uNL:<zjwwidvUZ|^Fqx3fPRUGUB6t=h6S9BO,>D^39 :+@Rn0MCs}RQ' );
define( 'SECURE_AUTH_SALT',  '*0aH=koWRuYkak{)K[?39bLbDB3-Wd%T@OYo:Y`C6Di+=W=k,*aA-FE2K0(Ry:Lk' );
define( 'LOGGED_IN_SALT',    '2_,OPz_W6O*3@Qa?de&4?+N8KZ!n1I-`g`@}lIH+/@imjOh&i,j[k:h%-e8`{jvi' );
define( 'NONCE_SALT',        'DZ]k,|B5F.xkE=sx.Si4#2%[M=Y#L{AuL/NcO>+[4Qf> :e+,8<Bhr,T&n$%J2G3' );
define( 'WP_CACHE_KEY_SALT', '?DsbS0, 3RG-+gi]xHx6Bcpb&%HowG_AChnaq*fquvkF*J!i$CqjG9x?a=qLc^Na' );

/** WordPress Database Table prefix. */
$table_prefix = 'wp_';

/* Add any custom values between this line and the "stop editing" line. */

define( 'WP_DEBUG', true );
define( 'WP_DEBUG_LOG', true );
define( 'WP_DEBUG_DISPLAY', false );

define( 'WP_ENVIRONMENT_TYPE', 'local' );

/* That's all, stop editing! Happy publishing. */

if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

require_once ABSPATH . 'wp-settings.php';