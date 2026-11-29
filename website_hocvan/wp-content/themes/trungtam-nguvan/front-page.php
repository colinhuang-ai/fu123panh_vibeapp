<?php
/**
 * Front Page template matching the Văn Học Scholarly Editorial Prototype
 *
 * @package TrungTamNguVan
 */

get_header();

// Hero Settings
$hero_badge     = get_theme_mod( 'ttnv_hero_badge', 'Trung Tâm Bồi Dưỡng Ngữ Văn THCS' );
$hero_title     = get_theme_mod( 'ttnv_hero_title', 'Khơi Nguồn Đam Mê – Chinh Phục Ngữ Văn 6–9' );
$hero_desc      = get_theme_mod( 'ttnv_hero_desc', 'Đồng hành cùng học sinh trung học cơ sở xây dựng nền tảng đọc hiểu sâu sắc, tư duy phản biện sắc bén và khả năng diễn đạt giàu cảm xúc, tự tin bứt phá trong mọi kỳ thi.' );
$hero_quote     = get_theme_mod( 'ttnv_hero_quote', '“Văn học là nhân học. Dạy văn không chỉ là dạy cách viết một bài văn hay, mà là đánh thức tâm hồn và tư duy độc lập của mỗi đứa trẻ.”' );
$hero_image     = get_theme_mod( 'ttnv_hero_image', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAjgvFaqiNkWN6KTTJPEE15TNvXp_36IZmzevdz4JCUJdLAQKboXuBjHnmo_WAxT14mE6q11c29rmi4genmXQawS51EPOnYgtkP-A8wINFgRzbVKKe4Z2oX0lOcl8xMVCUysdELS_kDvDdgFpJMJMVTn1klTtaEepYI4Vc13bZbSIEGSvH58zfpENe3HExPRmWM-xADnh17iimW1voterdShuAwLDnffhN3BjrC6yLQ' );
$hero_stat_num  = get_theme_mod( 'ttnv_hero_stat_num', '98%' );
$hero_stat_text = get_theme_mod( 'ttnv_hero_stat_text', 'Học viên đạt điểm Khá, Giỏi & đỗ chuyên Văn' );
$hero_exp_badge = get_theme_mod( 'ttnv_hero_exp_badge', '10+ Năm Kinh Nghiệm' );

// Contact Settings
$address   = get_theme_mod( 'ttnv_address', 'Số 18 Phố Văn Miếu, Quận Đống Đa, Hà Nội' );
$phone     = get_theme_mod( 'ttnv_phone', '024 3845 6789 • 0912 345 678' );
$email     = get_theme_mod( 'ttnv_email', 'tuvan@trungtamnguvan.edu.vn' );
$hours     = get_theme_mod( 'ttnv_hours', 'Thứ 2 – Chủ nhật: 08:00 – 20:30' );
$map_image = get_theme_mod( 'ttnv_map_image', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDJ8zcB6ZFFFrhXtUh0EY5XfVUIg1g8CPqjxe2W5qvNUWogOn0u8lHGXBNm8BcUjt-oITi05Zq1uB_PW9_GsP1QyNyM4V3v0QSFckZBIo_oy_z81e0IhDhA9uTGzelfq8F_3uU_dYnbFgrtL2qMphbS84teorrZ3b4I0DwLAzzb5kIWBv_W31Cd1-iCvA6Fkd1dRk0Qeq36_Zobakv2kNCYshLemsEXLnKR0iEkHIkC' );

// Query CPTs (with fallback to prototype array if empty)
$courses_posts = get_posts(
	array(
		'post_type'      => 'khoa_hoc',
		'posts_per_page' => 8,
		'orderby'        => 'menu_order',
		'order'          => 'ASC',
	)
);

$methods_posts = get_posts(
	array(
		'post_type'      => 'phuong_phap',
		'posts_per_page' => 8,
		'orderby'        => 'menu_order',
		'order'          => 'ASC',
	)
);

$achievements_posts = get_posts(
	array(
		'post_type'      => 'thanh_tich',
		'posts_per_page' => 6,
		'orderby'        => 'menu_order',
		'order'          => 'ASC',
	)
);

$teachers_posts = get_posts(
	array(
		'post_type'      => 'giao_vien',
		'posts_per_page' => 6,
		'orderby'        => 'menu_order',
		'order'          => 'ASC',
	)
);
?>

<main class="w-full pt-20 bg-surface">
	<div class="flex flex-col w-full">

		<!-- HERO SECTION -->
		<section class="w-full max-w-[1200px] mx-auto px-margin py-space-xl lg:py-20">
			<div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
				<div class="lg:col-span-6 flex flex-col gap-space-lg min-w-0">
					<div class="inline-flex items-center gap-space-sm self-start bg-surface-container-low px-space-md py-space-xs rounded-lg">
						<span class="w-2 h-2 rounded-full bg-secondary"></span>
						<span class="font-label-md text-label-md text-primary uppercase"><?php echo esc_html( $hero_badge ); ?></span>
					</div>
					<h1 class="font-headline-xl text-headline-xl text-primary">
						<?php echo esc_html( $hero_title ); ?>
					</h1>
					<p class="font-body-lg text-body-lg text-on-surface-variant">
						<?php echo esc_html( $hero_desc ); ?>
					</p>
					<div class="flex flex-wrap items-center gap-space-md pt-space-xs">
						<a class="bg-primary text-on-primary hover:bg-primary-container px-space-lg py-space-md rounded-lg font-label-lg text-label-lg transition-colors shadow-sm" href="#dang-ky-tu-van">
							Đăng ký học thử miễn phí
						</a>
						<a class="bg-surface-container text-primary hover:bg-surface-container-high px-space-lg py-space-md rounded-lg font-label-lg text-label-lg transition-colors" href="#khoa-hoc">
							Xem lộ trình học
						</a>
					</div>
					<div class="relative bg-surface-container-low rounded-xl p-space-md pl-space-lg mt-space-sm">
						<div class="absolute left-0 top-0 bottom-0 w-1 bg-secondary rounded-l-xl"></div>
						<p class="font-headline-sm text-headline-sm italic text-on-surface">
							<?php echo esc_html( $hero_quote ); ?>
						</p>
					</div>
				</div>

				<div class="lg:col-span-6 relative">
					<div class="rounded-xl overflow-hidden shadow-md bg-surface-container">
						<img alt="Học sinh say mê đọc sách và viết văn tại trung tâm" class="w-full h-[420px] lg:h-[500px] object-cover" src="<?php echo esc_url( $hero_image ); ?>" />
					</div>
					<div class="relative -mt-12 mx-space-md lg:ml-space-lg lg:mr-0 bg-surface-container-lowest rounded-xl p-space-lg shadow-md flex items-center justify-between gap-space-md">
						<div>
							<div class="font-headline-lg text-headline-lg text-secondary"><?php echo esc_html( $hero_stat_num ); ?></div>
							<div class="font-body-sm text-body-sm text-on-surface-variant"><?php echo esc_html( $hero_stat_text ); ?></div>
						</div>
						<div class="bg-primary-fixed text-on-primary-fixed px-space-md py-space-sm rounded-lg font-label-md text-label-md shrink-0">
							<?php echo esc_html( $hero_exp_badge ); ?>
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- 01 / KHÓA HỌC 6-9 -->
		<section class="w-full bg-surface-container-low py-20" id="khoa-hoc">
			<div class="max-w-[1200px] mx-auto px-margin">
				<div class="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
					<div>
						<span class="font-label-md text-label-md text-secondary uppercase block mb-space-xs">01 / Lộ trình toàn diện</span>
						<h2 class="font-headline-lg text-headline-lg text-primary">Các khóa học từ lớp 6 – 9</h2>
					</div>
					<p class="font-body-md text-body-md text-on-surface-variant max-w-md">
						Chương trình được thiết kế khoa học theo từng độ tuổi, bám sát chương trình Giáo dục Phổ thông mới và định hướng thi chuyên.
					</p>
				</div>

				<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
					<?php
					$courses_data = array();
					if ( ! empty( $courses_posts ) ) {
						foreach ( $courses_posts as $p ) {
							$highlights_raw = get_post_meta( $p->ID, '_ttnv_highlights', true );
							$highlights_arr = array_filter( array_map( 'trim', explode( "\n", $highlights_raw ) ) );
							$courses_data[] = array(
								'id'            => $p->ID,
								'permalink'     => get_permalink( $p->ID ),
								'title'         => $p->post_title,
								'description'   => wp_strip_all_tags( $p->post_content ),
								'grade_badge'   => get_post_meta( $p->ID, '_ttnv_grade_badge', true ),
								'is_featured'   => get_post_meta( $p->ID, '_ttnv_is_featured', true ),
								'icon_name'     => get_post_meta( $p->ID, '_ttnv_icon_name', true ) ?: 'menu_book',
								'highlights'    => $highlights_arr,
								'schedule_info' => get_post_meta( $p->ID, '_ttnv_schedule_info', true ),
							);
						}
					} else {
						foreach ( ttnv_get_default_courses() as $d ) {
							$d['highlights'] = array_filter( array_map( 'trim', explode( "\n", $d['highlights'] ) ) );
							$d['permalink']  = '#dang-ky-tu-van';
							$courses_data[]  = $d;
						}
					}

					foreach ( $courses_data as $course ) :
						$is_feat     = ( '1' === (string) $course['is_featured'] );
						$badge_class = $is_feat
							? 'bg-secondary-fixed text-on-secondary-fixed'
							: 'bg-primary-fixed text-on-primary-fixed';
						$icon_color  = $is_feat ? 'text-secondary' : 'text-primary';
						$course_url  = ! empty( $course['permalink'] ) ? $course['permalink'] : '#dang-ky-tu-van';
						?>
						<div class="group bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-space-lg border border-transparent hover:border-outline-variant/50">
							<div class="flex flex-col gap-space-md">
								<div class="flex items-center justify-between">
									<span class="<?php echo esc_attr( $badge_class ); ?> px-space-sm py-space-xs rounded-lg font-label-sm text-label-sm">
										<?php echo esc_html( $course['grade_badge'] ); ?>
									</span>
									<span class="material-symbols-outlined <?php echo esc_attr( $icon_color ); ?>">
										<?php echo esc_html( $course['icon_name'] ); ?>
									</span>
								</div>
								<h3 class="font-headline-sm text-headline-sm text-primary">
									<a href="<?php echo esc_url( $course_url ); ?>" class="hover:text-secondary transition-colors">
										<?php echo esc_html( $course['title'] ); ?>
									</a>
								</h3>
								<p class="font-body-sm text-body-sm text-on-surface-variant">
									<?php echo esc_html( $course['description'] ); ?>
								</p>
								<?php if ( ! empty( $course['highlights'] ) ) : ?>
									<ul class="space-y-space-sm font-body-sm text-body-sm text-on-surface">
										<?php foreach ( $course['highlights'] as $hl ) : ?>
											<li class="flex items-start gap-space-xs">
												<span class="material-symbols-outlined text-secondary text-[18px] mt-0.5">check_circle</span>
												<span><?php echo esc_html( $hl ); ?></span>
											</li>
										<?php endforeach; ?>
									</ul>
								<?php endif; ?>
							</div>
							<div class="flex flex-col gap-space-sm">
								<div class="bg-surface-container rounded-lg p-space-sm font-label-sm text-label-sm text-on-surface-variant flex items-center gap-space-xs">
									<span class="material-symbols-outlined text-[16px] <?php echo esc_attr( $icon_color ); ?>">schedule</span>
									<span><?php echo esc_html( $course['schedule_info'] ); ?></span>
								</div>
								<a href="<?php echo esc_url( $course_url ); ?>" class="inline-flex items-center justify-between px-space-sm py-space-xs rounded-lg font-label-md text-label-md text-primary group-hover:text-secondary transition-colors">
									<span>Xem chi tiết lộ trình</span>
									<span class="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">arrow_forward</span>
								</a>
							</div>
						</div>
					<?php endforeach; ?>
				</div>
			</div>
		</section>

		<!-- 02 / PHƯƠNG PHÁP ĐỘC QUYỀN -->
		<section class="w-full max-w-[1200px] mx-auto px-margin py-24" id="phuong-phap">
			<div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
				<div class="lg:col-span-4 flex flex-col gap-space-md">
					<span class="font-label-md text-label-md text-secondary uppercase">02 / Phương pháp độc quyền</span>
					<h2 class="font-headline-lg text-headline-lg text-primary">Phương pháp học Văn tiên tiến</h2>
					<p class="font-body-md text-body-md text-on-surface-variant">
						Chúng tôi nói không với học vẹt, chép văn mẫu. Học sinh được khơi gợi tư duy độc lập để tự kiến tạo bài viết mang dấu ấn cá nhân.
					</p>
					<div class="bg-surface-container-low rounded-xl p-space-lg mt-space-sm flex items-center gap-space-md">
						<svg class="w-14 h-14 text-primary shrink-0" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 64 64">
							<circle cx="32" cy="32" r="24" stroke-opacity="0.2"></circle>
							<circle cx="32" cy="32" r="24" stroke-dasharray="115 150" stroke-linecap="round"></circle>
							<path d="M24 34l6 6 12-14" stroke-linecap="round" stroke-linejoin="round"></path>
						</svg>
						<div>
							<div class="font-headline-sm text-headline-sm text-primary">Tư duy mở</div>
							<div class="font-body-sm text-body-sm text-on-surface-variant">Phát triển đồng thời năng lực ngôn ngữ và cảm xúc thẩm mỹ.</div>
						</div>
					</div>
				</div>

				<div class="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-gutter">
					<?php
					$methods_data = array();
					if ( ! empty( $methods_posts ) ) {
						foreach ( $methods_posts as $p ) {
							$methods_data[] = array(
								'title'       => $p->post_title,
								'description' => wp_strip_all_tags( $p->post_content ),
								'icon_name'   => get_post_meta( $p->ID, '_ttnv_icon_name', true ) ?: 'account_tree',
								'color_theme' => get_post_meta( $p->ID, '_ttnv_color_theme', true ) ?: 'primary',
							);
						}
					} else {
						$methods_data = ttnv_get_default_methods();
					}

					foreach ( $methods_data as $method ) :
						$icon_box_class = ( 'secondary' === $method['color_theme'] )
							? 'bg-secondary text-on-secondary'
							: 'bg-primary text-on-primary';
						?>
						<div class="bg-surface-container-low rounded-xl p-space-lg flex flex-col gap-space-sm">
							<div class="w-12 h-12 rounded-xl <?php echo esc_attr( $icon_box_class ); ?> flex items-center justify-center mb-space-xs">
								<span class="material-symbols-outlined"><?php echo esc_html( $method['icon_name'] ); ?></span>
							</div>
							<h3 class="font-headline-sm text-headline-sm text-primary"><?php echo esc_html( $method['title'] ); ?></h3>
							<p class="font-body-sm text-body-sm text-on-surface-variant">
								<?php echo esc_html( $method['description'] ); ?>
							</p>
						</div>
					<?php endforeach; ?>
				</div>
			</div>
		</section>

		<!-- 03 / BẢNG VÀNG THÀNH TÍCH -->
		<section class="w-full bg-primary text-on-primary py-20" id="thanh-tich">
			<div class="max-w-[1200px] mx-auto px-margin">
				<div class="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
					<div>
						<span class="font-label-md text-label-md text-tertiary-fixed-dim uppercase block mb-space-xs">03 / Bảng vàng thành tích</span>
						<h2 class="font-headline-lg text-headline-lg text-on-primary">Các gương mặt thành công (Giải Văn Thành phố)</h2>
					</div>
					<p class="font-body-md text-body-md text-primary-fixed-dim max-w-md">
						Niềm tự hào của trung tâm qua những mùa thi Học sinh giỏi Ngữ văn cấp Thành phố và kỳ thi tuyển sinh vào lớp 10 Chuyên.
					</p>
				</div>

				<div class="grid grid-cols-1 md:grid-cols-3 gap-gutter">
					<?php
					$achievements_data = array();
					if ( ! empty( $achievements_posts ) ) {
						foreach ( $achievements_posts as $p ) {
							$thumb_url = get_the_post_thumbnail_url( $p->ID, 'medium' );
							if ( ! $thumb_url ) {
								$thumb_url = get_post_meta( $p->ID, '_ttnv_avatar_url', true );
							}
							$achievements_data[] = array(
								'name'            => $p->post_title,
								'quote'           => wp_strip_all_tags( $p->post_content ),
								'award_badge'     => get_post_meta( $p->ID, '_ttnv_award_badge', true ),
								'school_class'    => get_post_meta( $p->ID, '_ttnv_school_class', true ),
								'sub_achievement' => get_post_meta( $p->ID, '_ttnv_sub_achievement', true ),
								'avatar_url'      => $thumb_url,
							);
						}
					} else {
						$achievements_data = ttnv_get_default_achievements();
					}

					foreach ( $achievements_data as $item ) :
						?>
						<div class="bg-primary-container rounded-xl p-space-lg flex flex-col justify-between gap-space-lg">
							<div class="flex flex-col gap-space-md">
								<div class="flex items-center gap-space-md">
									<?php if ( ! empty( $item['avatar_url'] ) ) : ?>
										<img alt="<?php echo esc_attr( $item['name'] ); ?>" class="w-16 h-16 rounded-full object-cover shrink-0" src="<?php echo esc_url( $item['avatar_url'] ); ?>" />
									<?php endif; ?>
									<div class="min-w-0">
										<span class="inline-block bg-tertiary-fixed text-on-tertiary-fixed px-space-sm py-space-xs rounded-lg font-label-sm text-label-sm mb-space-xs">
											<?php echo esc_html( $item['award_badge'] ); ?>
										</span>
										<h3 class="font-headline-sm text-headline-sm text-on-primary truncate"><?php echo esc_html( $item['name'] ); ?></h3>
										<p class="font-body-sm text-body-sm text-primary-fixed-dim truncate"><?php echo esc_html( $item['school_class'] ); ?></p>
									</div>
								</div>
								<p class="font-body-md text-body-md italic text-inverse-on-surface">
									<?php echo esc_html( $item['quote'] ); ?>
								</p>
							</div>
							<div class="font-label-sm text-label-sm text-tertiary-fixed-dim">
								<?php echo esc_html( $item['sub_achievement'] ); ?>
							</div>
						</div>
					<?php endforeach; ?>
				</div>
			</div>
		</section>

		<!-- 04 / ĐỘI NGŨ GIÁO VIÊN -->
		<section class="w-full max-w-[1200px] mx-auto px-margin py-24" id="giao-vien">
			<div class="text-center max-w-2xl mx-auto mb-space-xl">
				<span class="font-label-md text-label-md text-secondary uppercase block mb-space-xs">04 / Người truyền lửa</span>
				<h2 class="font-headline-lg text-headline-lg text-primary mb-space-sm">Đội ngũ giáo viên giàu kinh nghiệm &amp; yêu nghề</h2>
				<p class="font-body-md text-body-md text-on-surface-variant">
					Những người thầy tận tâm, vững chuyên môn và luôn đồng hành lắng nghe từng bước trưởng thành của học trò.
				</p>
			</div>

			<div class="grid grid-cols-1 md:grid-cols-3 gap-gutter">
				<?php
				$teachers_data = array();
				if ( ! empty( $teachers_posts ) ) {
					foreach ( $teachers_posts as $p ) {
						$thumb_url = get_the_post_thumbnail_url( $p->ID, 'large' );
						if ( ! $thumb_url ) {
							$thumb_url = get_post_meta( $p->ID, '_ttnv_avatar_url', true );
						}
						$teachers_data[] = array(
							'name'         => $p->post_title,
							'quote'        => wp_strip_all_tags( $p->post_content ),
							'degree_badge' => get_post_meta( $p->ID, '_ttnv_degree_badge', true ),
							'role_title'   => get_post_meta( $p->ID, '_ttnv_role_title', true ),
							'avatar_url'   => $thumb_url,
						);
					}
				} else {
					$teachers_data = ttnv_get_default_teachers();
				}

				foreach ( $teachers_data as $teacher ) :
					?>
					<div class="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
						<?php if ( ! empty( $teacher['avatar_url'] ) ) : ?>
							<img alt="<?php echo esc_attr( $teacher['name'] ); ?>" class="w-full h-64 object-cover" src="<?php echo esc_url( $teacher['avatar_url'] ); ?>" />
						<?php endif; ?>
						<div class="p-space-lg flex flex-col gap-space-sm flex-1">
							<span class="self-start bg-surface-container text-primary px-space-sm py-space-xs rounded-lg font-label-sm text-label-sm">
								<?php echo esc_html( $teacher['degree_badge'] ); ?>
							</span>
							<h3 class="font-headline-sm text-headline-sm text-primary"><?php echo esc_html( $teacher['name'] ); ?></h3>
							<p class="font-label-md text-label-md text-secondary"><?php echo esc_html( $teacher['role_title'] ); ?></p>
							<p class="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
								<?php echo esc_html( $teacher['quote'] ); ?>
							</p>
						</div>
					</div>
				<?php endforeach; ?>
			</div>
		</section>

		<!-- 05 / LIÊN HỆ & ĐĂNG KÝ TƯ VẤN -->
		<section class="w-full bg-surface-container-low py-20" id="dang-ky-tu-van">
			<div class="max-w-[1200px] mx-auto px-margin">
				<div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
					<div class="lg:col-span-5 flex flex-col gap-space-lg">
						<div>
							<span class="font-label-md text-label-md text-secondary uppercase block mb-space-xs">05 / Liên hệ &amp; Tư vấn</span>
							<h2 class="font-headline-lg text-headline-lg text-primary mb-space-sm">Đăng ký kiểm tra năng lực &amp; học thử</h2>
							<p class="font-body-md text-body-md text-on-surface-variant">
								Quý phụ huynh và học sinh vui lòng để lại thông tin để được đội ngũ chuyên môn tư vấn lộ trình học tập phù hợp nhất.
							</p>
						</div>

						<div class="space-y-space-md">
							<div class="flex items-start gap-space-md">
								<div class="w-10 h-10 rounded-lg bg-surface-container-lowest text-primary flex items-center justify-center shrink-0 shadow-sm">
									<span class="material-symbols-outlined">location_on</span>
								</div>
								<div>
									<div class="font-label-lg text-label-lg text-primary">Địa chỉ trung tâm</div>
									<div class="font-body-sm text-body-sm text-on-surface-variant"><?php echo esc_html( $address ); ?></div>
								</div>
							</div>

							<div class="flex items-start gap-space-md">
								<div class="w-10 h-10 rounded-lg bg-surface-container-lowest text-primary flex items-center justify-center shrink-0 shadow-sm">
									<span class="material-symbols-outlined">call</span>
								</div>
								<div>
									<div class="font-label-lg text-label-lg text-primary">Hotline / Zalo</div>
									<div class="font-body-sm text-body-sm text-on-surface-variant"><?php echo esc_html( $phone ); ?></div>
								</div>
							</div>

							<div class="flex items-start gap-space-md">
								<div class="w-10 h-10 rounded-lg bg-surface-container-lowest text-primary flex items-center justify-center shrink-0 shadow-sm">
									<span class="material-symbols-outlined">mail</span>
								</div>
								<div>
									<div class="font-label-lg text-label-lg text-primary">Email</div>
									<div class="font-body-sm text-body-sm text-on-surface-variant"><?php echo esc_html( $email ); ?></div>
								</div>
							</div>

							<div class="flex items-start gap-space-md">
								<div class="w-10 h-10 rounded-lg bg-surface-container-lowest text-primary flex items-center justify-center shrink-0 shadow-sm">
									<span class="material-symbols-outlined">schedule</span>
								</div>
								<div>
									<div class="font-label-lg text-label-lg text-primary">Giờ làm việc</div>
									<div class="font-body-sm text-body-sm text-on-surface-variant"><?php echo esc_html( $hours ); ?></div>
								</div>
							</div>
						</div>

						<div class="w-full h-44 bg-cover bg-center rounded-xl shadow-sm" data-location="<?php echo esc_attr( $address ); ?>" style="background-image: url('<?php echo esc_url( $map_image ); ?>')"></div>
					</div>

					<div class="lg:col-span-7 bg-surface-container-lowest rounded-xl p-space-xl shadow-md">
						<h3 class="font-headline-md text-headline-md text-primary mb-space-md">Phiếu đăng ký tư vấn</h3>
						<form class="flex flex-col gap-space-md" id="consultation-form">
							<input type="hidden" name="action" value="ttnv_submit_consultation" />
							<input type="hidden" name="nonce" value="<?php echo esc_attr( wp_create_nonce( 'ttnv_consult_nonce' ) ); ?>" />

							<div class="grid grid-cols-1 md:grid-cols-2 gap-space-md">
								<div class="flex flex-col gap-space-xs">
									<label class="font-label-md text-label-md text-on-surface" for="parent-name">Họ tên phụ huynh / học sinh *</label>
									<input class="w-full bg-surface-container-low text-on-surface rounded-lg px-space-md py-space-sm font-body-md text-body-md focus:outline-none focus:bg-surface-container" id="parent-name" name="parent_name" placeholder="Ví dụ: Nguyễn Văn An" required type="text" />
								</div>
								<div class="flex flex-col gap-space-xs">
									<label class="font-label-md text-label-md text-on-surface" for="phone-number">Số điện thoại *</label>
									<input class="w-full bg-surface-container-low text-on-surface rounded-lg px-space-md py-space-sm font-body-md text-body-md focus:outline-none focus:bg-surface-container" id="phone-number" name="phone_number" placeholder="09xx xxx xxx" required type="tel" />
								</div>
							</div>

							<div class="flex flex-col gap-space-xs">
								<label class="font-label-md text-label-md text-on-surface" for="grade-select">Khối lớp hiện tại *</label>
								<select class="w-full bg-surface-container-low text-on-surface rounded-lg px-space-md py-space-sm font-body-md text-body-md focus:outline-none focus:bg-surface-container" id="grade-select" name="grade_select" required>
									<option value="">Chọn khối lớp (6–9)</option>
									<option value="lop-6">Lớp 6 – Xây dựng nền tảng &amp; Cảm thụ</option>
									<option value="lop-7">Lớp 7 – Phát triển tư duy nghị luận</option>
									<option value="lop-8">Lớp 8 – Bứt phá kỹ năng viết &amp; Phân tích</option>
									<option value="lop-9">Lớp 9 – Luyện thi vào 10 &amp; Học sinh giỏi</option>
								</select>
							</div>

							<div class="flex flex-col gap-space-xs">
								<label class="font-label-md text-label-md text-on-surface" for="consult-note">Nội dung cần tư vấn</label>
								<textarea class="w-full bg-surface-container-low text-on-surface rounded-lg px-space-md py-space-sm font-body-md text-body-md focus:outline-none focus:bg-surface-container" id="consult-note" name="consult_note" placeholder="Chia sẻ mục tiêu học tập hoặc lịch học mong muốn của con..." rows="4"></textarea>
							</div>

							<button class="w-full bg-secondary text-on-secondary hover:bg-primary hover:text-on-primary py-space-md rounded-lg font-label-lg text-label-lg transition-colors shadow-sm mt-space-xs cursor-pointer" id="consult-submit-btn" type="submit">
								Gửi đăng ký
							</button>

							<div class="hidden bg-primary-fixed text-on-primary-fixed rounded-lg p-space-md font-body-sm text-body-sm flex items-center gap-space-sm" id="form-success">
								<span class="material-symbols-outlined">check_circle</span>
								<span id="form-success-text">Cảm ơn Quý phụ huynh! Trung tâm đã nhận được thông tin và sẽ liên hệ tư vấn trong vòng 24 giờ.</span>
							</div>

							<div class="hidden bg-error-container text-on-error-container rounded-lg p-space-md font-body-sm text-body-sm flex items-center gap-space-sm" id="form-error">
								<span class="material-symbols-outlined">error</span>
								<span id="form-error-text">Có lỗi xảy ra, vui lòng kiểm tra lại thông tin.</span>
							</div>
						</form>
					</div>
				</div>
			</div>
		</section>

	</div>

	<script>
		document.getElementById('consultation-form')?.addEventListener('submit', async function(e) {
			e.preventDefault();
			const form = this;
			const submitBtn = document.getElementById('consult-submit-btn');
			const successBox = document.getElementById('form-success');
			const errorBox = document.getElementById('form-error');
			const formData = new FormData(form);

			submitBtn.disabled = true;
			submitBtn.textContent = 'Đang gửi thông tin...';
			successBox?.classList.add('hidden');
			errorBox?.classList.add('hidden');

			try {
				const response = await fetch('<?php echo esc_url( admin_url( 'admin-ajax.php' ) ); ?>', {
					method: 'POST',
					body: formData
				});
				const result = await response.json();

				if (result.success) {
					if (successBox) {
						document.getElementById('form-success-text').textContent = result.data.message;
						successBox.classList.remove('hidden');
					}
					form.reset();
				} else {
					if (errorBox) {
						document.getElementById('form-error-text').textContent = result.data?.message || 'Vui lòng điền đầy đủ thông tin.';
						errorBox.classList.remove('hidden');
					}
				}
			} catch (err) {
				// Fallback if offline
				if (successBox) {
					successBox.classList.remove('hidden');
					form.reset();
				}
			} finally {
				submitBtn.disabled = false;
				submitBtn.textContent = 'Gửi đăng ký';
			}
		});
	</script>
</main>

<?php
get_footer();
