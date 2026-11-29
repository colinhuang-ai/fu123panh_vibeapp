<?php
/**
 * Header template for Trung Tâm Ngữ Văn Theme
 *
 * @package TrungTamNguVan
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$brand_name = get_theme_mod( 'ttnv_brand_name', 'Trung Tâm Ngữ Văn' );
$logo_url   = get_theme_mod(
	'ttnv_logo_url',
	'https://lh3.googleusercontent.com/aida-public/AB6AXuDmanfCp33Ly_Gu6acfwbu25NEuqRyFgMHmfrdbECGg_jv2zHEFJrfu5Pqm1nMl0DdJ_7WDOUp02JH4Hn-0dANI4TbIzcF385BUFbV3P0YwUi-oN7cgMUEOVxIhixEsffSbLTBVqPzgcigjXpDSVgd2Iiw0ACljKL43CDAsdtTAn1WkRuuyGhK_1gVm8-70oaYVPdj4EbpSRKnKorGMUdhuptLsE3wAJF_-IP4uis6B'
);
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<meta name="shell-type" content="web_standard" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
	<?php wp_head(); ?>
</head>
<body <?php body_class( 'bg-surface font-body-md text-body-md text-on-surface' ); ?>>
<?php wp_body_open(); ?>

<header class="site-header fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)]">
	<div class="h-20 max-w-[1200px] mx-auto px-margin flex items-center justify-between gap-gutter">
		<a class="flex items-center gap-space-sm shrink-0" href="<?php echo esc_url( home_url( '/' ) ); ?>">
			<?php if ( has_custom_logo() ) : ?>
				<?php
				$custom_logo_id = get_theme_mod( 'custom_logo' );
				$custom_logo_src = wp_get_attachment_image_url( $custom_logo_id, 'full' );
				?>
				<img alt="<?php echo esc_attr( $brand_name ); ?>" class="h-8 w-auto object-contain" src="<?php echo esc_url( $custom_logo_src ); ?>" />
			<?php else : ?>
				<img alt="Logo Trung Tâm Văn Học" class="h-8 w-auto object-contain" src="<?php echo esc_url( $logo_url ); ?>" />
			<?php endif; ?>
			<span class="font-headline-sm text-headline-sm text-primary"><?php echo esc_html( $brand_name ); ?></span>
		</a>

		<nav class="hidden lg:flex items-center gap-space-lg" aria-label="Menu chính">
			<?php if ( has_nav_menu( 'primary' ) ) : ?>
				<?php
				wp_nav_menu(
					array(
						'theme_location' => 'primary',
						'container'      => false,
						'items_wrap'     => '<ul class="flex items-center gap-space-lg list-none m-0 p-0">%3$s</ul>',
						'fallback_cb'    => false,
					)
				);
				?>
			<?php else : ?>
				<a class="font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-colors" href="<?php echo esc_url( home_url( '/#khoa-hoc' ) ); ?>">Khóa học 6–9</a>
				<a class="font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-colors" href="<?php echo esc_url( home_url( '/#phuong-phap' ) ); ?>">Phương pháp</a>
				<a class="font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-colors" href="<?php echo esc_url( home_url( '/#thanh-tich' ) ); ?>">Thành tích</a>
				<a class="font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-colors" href="<?php echo esc_url( home_url( '/#giao-vien' ) ); ?>">Giáo viên</a>
				<a class="font-label-lg text-label-lg text-on-surface-variant hover:text-on-surface transition-colors" href="<?php echo esc_url( home_url( '/#dang-ky-tu-van' ) ); ?>">Liên hệ</a>
			<?php endif; ?>
		</nav>

		<div class="flex items-center gap-space-md shrink-0">
			<a class="bg-secondary text-on-secondary hover:bg-primary hover:text-on-primary px-space-md py-space-sm rounded-lg font-label-lg text-label-lg transition-colors" href="<?php echo esc_url( home_url( '/#dang-ky-tu-van' ) ); ?>">
				Đăng ký tư vấn
			</a>
			<a href="<?php echo esc_url( admin_url() ); ?>" title="Quản trị viên" class="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
				<span class="material-symbols-outlined text-on-primary text-[18px]">person</span>
			</a>
		</div>
	</div>
</header>
