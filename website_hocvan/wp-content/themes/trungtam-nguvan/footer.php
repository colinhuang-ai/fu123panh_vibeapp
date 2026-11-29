<?php
/**
 * Footer template for Trung Tâm Ngữ Văn Theme
 *
 * @package TrungTamNguVan
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$brand_name  = get_theme_mod( 'ttnv_brand_name', 'Trung Tâm Ngữ Văn' );
$footer_desc = get_theme_mod( 'ttnv_footer_desc', 'Bồi dưỡng tư duy đọc hiểu, cảm thụ văn học và kỹ năng viết nghị luận chuyên sâu dành cho học sinh THCS từ lớp 6 đến lớp 9.' );
$address     = get_theme_mod( 'ttnv_address', 'Số 18 Phố Văn Miếu, Quận Đống Đa, Hà Nội' );
$phone_short = get_theme_mod( 'ttnv_phone_short', '024 3845 6789' );
$email       = get_theme_mod( 'ttnv_email', 'tuvan@trungtamnguvan.edu.vn' );
$copyright   = get_theme_mod( 'ttnv_copyright', '© 2025 Trung Tâm Bồi Dưỡng Ngữ Văn. Bảo lưu mọi quyền.' );
?>

<footer class="w-full bg-surface-container-low text-on-surface py-space-xl">
	<div class="max-w-[1200px] mx-auto px-margin grid grid-cols-1 md:grid-cols-3 gap-gutter">
		<div>
			<div class="font-headline-sm text-headline-sm text-primary mb-space-sm"><?php echo esc_html( $brand_name ); ?></div>
			<p class="font-body-sm text-body-sm text-on-surface-variant"><?php echo esc_html( $footer_desc ); ?></p>
		</div>

		<div>
			<div class="font-label-lg text-label-lg text-on-surface mb-space-sm">Liên kết nhanh</div>
			<ul class="space-y-space-xs font-body-sm text-body-sm">
				<li><a class="text-on-surface-variant hover:text-primary transition-colors" href="<?php echo esc_url( home_url( '/#khoa-hoc' ) ); ?>">Khóa học 6–9</a></li>
				<li><a class="text-on-surface-variant hover:text-primary transition-colors" href="<?php echo esc_url( home_url( '/#phuong-phap' ) ); ?>">Phương pháp giảng dạy</a></li>
				<li><a class="text-on-surface-variant hover:text-primary transition-colors" href="<?php echo esc_url( home_url( '/#thanh-tich' ) ); ?>">Thành tích học viên</a></li>
				<li><a class="text-on-surface-variant hover:text-primary transition-colors" href="<?php echo esc_url( home_url( '/#giao-vien' ) ); ?>">Đội ngũ giáo viên</a></li>
				<li><a class="text-on-surface-variant hover:text-primary transition-colors" href="<?php echo esc_url( home_url( '/#dang-ky-tu-van' ) ); ?>">Liên hệ</a></li>
			</ul>
		</div>

		<div>
			<div class="font-label-lg text-label-lg text-on-surface mb-space-sm">Thông tin liên hệ</div>
			<ul class="space-y-space-sm font-body-sm text-body-sm text-on-surface-variant">
				<li class="flex items-start gap-space-sm">
					<span class="material-symbols-outlined text-primary text-[18px] mt-0.5">location_on</span>
					<span><?php echo esc_html( $address ); ?></span>
				</li>
				<li class="flex items-center gap-space-sm">
					<span class="material-symbols-outlined text-primary text-[18px]">call</span>
					<span><?php echo esc_html( $phone_short ); ?></span>
				</li>
				<li class="flex items-center gap-space-sm">
					<span class="material-symbols-outlined text-primary text-[18px]">mail</span>
					<span><?php echo esc_html( $email ); ?></span>
				</li>
			</ul>
		</div>
	</div>

	<div class="max-w-[1200px] mx-auto px-margin mt-space-xl pt-space-md text-center font-label-sm text-label-sm text-on-surface-variant">
		<?php echo esc_html( $copyright ); ?>
	</div>
</footer>

<?php wp_footer(); ?>
</body>
</html>
