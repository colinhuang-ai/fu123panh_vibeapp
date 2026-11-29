<?php
/**
 * Single Course Detail Template (Trang Chi Tiết Khóa Học Ngữ Văn 6–9)
 * Designed according to Văn Học Scholarly Editorial (DESIGN.md)
 *
 * @package TrungTamNguVan
 */

get_header();

while ( have_posts() ) :
	the_post();
	$post_id       = get_the_ID();
	$grade_badge   = get_post_meta( $post_id, '_ttnv_grade_badge', true ) ?: 'Lớp 6–9';
	$is_featured   = get_post_meta( $post_id, '_ttnv_is_featured', true );
	$icon_name     = get_post_meta( $post_id, '_ttnv_icon_name', true ) ?: 'menu_book';
	$schedule_info = get_post_meta( $post_id, '_ttnv_schedule_info', true ) ?: '2 buổi/tuần • Sĩ số 10–12 HS';
	$highlights_raw = get_post_meta( $post_id, '_ttnv_highlights', true );
	$highlights     = array_filter( array_map( 'trim', explode( "\n", $highlights_raw ) ) );

	// Get grade-specific rich defaults and merge with any custom meta overrides
	$defaults = ttnv_get_course_detail_defaults( $grade_badge );

	$duration_detail = get_post_meta( $post_id, '_ttnv_duration_detail', true ) ?: $defaults['duration_detail'];
	$literary_quote  = get_post_meta( $post_id, '_ttnv_literary_quote', true ) ?: $defaults['literary_quote'];

	$custom_audience = get_post_meta( $post_id, '_ttnv_target_audience', true );
	$target_audience = ! empty( $custom_audience )
		? array_filter( array_map( 'trim', explode( "\n", $custom_audience ) ) )
		: $defaults['target_audience'];

	$custom_outcomes   = get_post_meta( $post_id, '_ttnv_learning_outcomes', true );
	$learning_outcomes = ! empty( $custom_outcomes )
		? array_filter( array_map( 'trim', explode( "\n", $custom_outcomes ) ) )
		: $defaults['learning_outcomes'];

	$custom_modules = get_post_meta( $post_id, '_ttnv_curriculum_modules', true );
	$modules        = array();
	if ( ! empty( $custom_modules ) ) {
		$lines = array_filter( array_map( 'trim', explode( "\n", $custom_modules ) ) );
		foreach ( $lines as $idx => $line ) {
			$parts     = array_map( 'trim', explode( '|', $line ) );
			$modules[] = array(
				'title'    => isset( $parts[0] ) ? $parts[0] : 'Chuyên đề ' . ( $idx + 1 ),
				'sessions' => isset( $parts[1] ) ? $parts[1] : '16 buổi',
				'desc'     => isset( $parts[2] ) ? $parts[2] : '',
			);
		}
	} else {
		$modules = $defaults['modules'];
	}

	$is_feat     = ( '1' === (string) $is_featured );
	$badge_class = $is_feat
		? 'bg-secondary-fixed text-on-secondary-fixed'
		: 'bg-primary-fixed text-on-primary-fixed';

	$address = get_theme_mod( 'ttnv_address', 'Số 18 Phố Văn Miếu, Quận Đống Đa, Hà Nội' );
	$phone   = get_theme_mod( 'ttnv_phone', '024 3845 6789 • 0912 345 678' );

	// Other courses for bottom recommendation
	$other_courses = get_posts(
		array(
			'post_type'      => 'khoa_hoc',
			'posts_per_page' => 4,
			'post__not_in'   => array( $post_id ),
			'orderby'        => 'menu_order',
			'order'          => 'ASC',
		)
	);
	?>

	<main class="w-full pt-20 bg-surface">
		<!-- BREADCRUMB & COURSE HERO -->
		<section class="w-full bg-surface-container-low border-b border-outline-variant/30 py-space-xl lg:py-16">
			<div class="max-w-[1200px] mx-auto px-margin">
				<!-- Breadcrumb -->
				<nav class="flex flex-wrap items-center gap-space-xs font-label-md text-label-md text-on-surface-variant mb-space-lg" aria-label="Breadcrumb">
					<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="hover:text-primary transition-colors">Trang chủ</a>
					<span class="material-symbols-outlined text-[16px]">chevron_right</span>
					<a href="<?php echo esc_url( home_url( '/#khoa-hoc' ) ); ?>" class="hover:text-primary transition-colors">Khóa học 6–9</a>
					<span class="material-symbols-outlined text-[16px]">chevron_right</span>
					<span class="text-primary font-semibold"><?php echo esc_html( $grade_badge ); ?> – <?php the_title(); ?></span>
				</nav>

				<div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
					<div class="lg:col-span-7 flex flex-col gap-space-md">
						<div class="flex flex-wrap items-center gap-space-sm">
							<span class="<?php echo esc_attr( $badge_class ); ?> px-space-md py-space-xs rounded-lg font-label-md text-label-md inline-flex items-center gap-space-xs">
								<span class="material-symbols-outlined text-[16px]"><?php echo esc_html( $icon_name ); ?></span>
								<span><?php echo esc_html( $grade_badge ); ?></span>
							</span>
							<span class="bg-surface-container-lowest text-on-surface-variant px-space-md py-space-xs rounded-lg font-label-sm text-label-sm border border-outline-variant/40">
								<?php echo esc_html( $defaults['subtitle'] ); ?>
							</span>
						</div>

						<h1 class="font-headline-xl text-headline-xl-mobile lg:text-headline-xl text-primary">
							<?php the_title(); ?>
						</h1>

						<div class="font-body-lg text-body-lg text-on-surface-variant">
							<?php echo wp_kses_post( wpautop( get_the_content() ) ); ?>
						</div>

						<!-- Key Course Metadata Pills -->
						<div class="grid grid-cols-1 sm:grid-cols-3 gap-space-sm pt-space-xs">
							<div class="bg-surface-container-lowest rounded-xl p-space-md border border-outline-variant/30 flex items-center gap-space-sm">
								<div class="w-10 h-10 rounded-lg bg-primary-fixed text-on-primary-fixed flex items-center justify-center shrink-0">
									<span class="material-symbols-outlined text-[20px]">calendar_month</span>
								</div>
								<div>
									<div class="font-label-sm text-label-sm text-on-surface-variant">Lịch học &amp; Sĩ số</div>
									<div class="font-label-lg text-label-lg text-primary"><?php echo esc_html( $schedule_info ); ?></div>
								</div>
							</div>

							<div class="bg-surface-container-lowest rounded-xl p-space-md border border-outline-variant/30 flex items-center gap-space-sm">
								<div class="w-10 h-10 rounded-lg bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center shrink-0">
									<span class="material-symbols-outlined text-[20px]">schedule</span>
								</div>
								<div>
									<div class="font-label-sm text-label-sm text-on-surface-variant">Thời lượng buổi học</div>
									<div class="font-label-lg text-label-lg text-primary">90 – 120 phút / buổi</div>
								</div>
							</div>

							<div class="bg-surface-container-lowest rounded-xl p-space-md border border-outline-variant/30 flex items-center gap-space-sm">
								<div class="w-10 h-10 rounded-lg bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center shrink-0">
									<span class="material-symbols-outlined text-[20px]">verified</span>
								</div>
								<div>
									<div class="font-label-sm text-label-sm text-on-surface-variant">Chính sách học thử</div>
									<div class="font-label-lg text-label-lg text-primary">Test đầu vào &amp; Học thử</div>
								</div>
							</div>
						</div>

						<!-- Signature Literary Callout Block -->
						<div class="relative bg-surface-container-lowest rounded-xl p-space-md pl-space-lg mt-space-xs shadow-sm">
							<div class="absolute left-0 top-0 bottom-0 w-1 bg-secondary rounded-l-xl"></div>
							<p class="font-headline-sm text-headline-sm italic text-on-surface">
								<?php echo esc_html( $literary_quote ); ?>
							</p>
						</div>
					</div>

					<div class="lg:col-span-5">
						<div class="bg-surface-container-lowest rounded-xl p-space-lg shadow-md border border-outline-variant/30 flex flex-col gap-space-md">
							<div class="rounded-lg overflow-hidden h-56 bg-surface-container">
								<img alt="<?php the_title_attribute(); ?>" class="w-full h-full object-cover" src="<?php echo esc_url( $defaults['hero_image'] ); ?>" />
							</div>
							<div class="flex flex-col gap-space-xs">
								<span class="font-label-sm text-label-sm text-secondary uppercase">Trọng tâm khóa học</span>
								<div class="font-headline-sm text-headline-sm text-primary"><?php echo esc_html( $grade_badge ); ?>: <?php the_title(); ?></div>
								<p class="font-body-sm text-body-sm text-on-surface-variant"><?php echo esc_html( $duration_detail ); ?></p>
							</div>
							<?php if ( ! empty( $highlights ) ) : ?>
								<ul class="space-y-space-xs pt-space-xs border-t border-outline-variant/30 font-body-sm text-body-sm text-on-surface">
									<?php foreach ( $highlights as $hl ) : ?>
										<li class="flex items-start gap-space-xs">
											<span class="material-symbols-outlined text-secondary text-[18px] mt-0.5">check_circle</span>
											<span><?php echo esc_html( $hl ); ?></span>
										</li>
									<?php endforeach; ?>
								</ul>
							<?php endif; ?>
							<a href="#form-dang-ky-khoa-hoc" class="w-full bg-primary text-on-primary hover:bg-primary-container text-center py-space-md rounded-lg font-label-lg text-label-lg transition-colors shadow-sm">
								Đăng ký kiểm tra năng lực &amp; học thử
							</a>
						</div>
					</div>
				</div>
			</div>
		</section>

		<!-- MAIN 2-COLUMN CONTENT & STICKY SIDEBAR -->
		<section class="w-full max-w-[1200px] mx-auto px-margin py-16 lg:py-20">
			<div class="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">

				<!-- LEFT 8 COLUMNS: DETAILED EDITORIAL CONTENT -->
				<div class="lg:col-span-8 flex flex-col gap-space-xl">

					<!-- 1. ĐỐI TƯỢNG HỌC SINH & MỤC TIÊU ĐẦU RA -->
					<div class="grid grid-cols-1 md:grid-cols-2 gap-gutter">
						<div class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm border border-outline-variant/30 flex flex-col gap-space-md">
							<div class="flex items-center gap-space-sm">
								<div class="w-10 h-10 rounded-lg bg-primary text-on-primary flex items-center justify-center shrink-0">
									<span class="material-symbols-outlined text-[20px]">group</span>
								</div>
								<div>
									<span class="font-label-sm text-label-sm text-secondary uppercase block">01 / Đối tượng học viên</span>
									<h2 class="font-headline-sm text-headline-sm text-primary">Khóa học dành cho ai?</h2>
								</div>
							</div>
							<ul class="space-y-space-sm font-body-sm text-body-sm text-on-surface">
								<?php foreach ( $target_audience as $aud ) : ?>
									<li class="flex items-start gap-space-xs">
										<span class="material-symbols-outlined text-primary text-[18px] mt-0.5 shrink-0">arrow_right_alt</span>
										<span><?php echo esc_html( $aud ); ?></span>
									</li>
								<?php endforeach; ?>
							</ul>
						</div>

						<div class="bg-surface-container-lowest rounded-xl p-space-lg shadow-sm border border-outline-variant/30 flex flex-col gap-space-md">
							<div class="flex items-center gap-space-sm">
								<div class="w-10 h-10 rounded-lg bg-secondary text-on-secondary flex items-center justify-center shrink-0">
									<span class="material-symbols-outlined text-[20px]">workspace_premium</span>
								</div>
								<div>
									<span class="font-label-sm text-label-sm text-secondary uppercase block">02 / Chuẩn đầu ra</span>
									<h2 class="font-headline-sm text-headline-sm text-primary">Mục tiêu đạt được</h2>
								</div>
							</div>
							<ul class="space-y-space-sm font-body-sm text-body-sm text-on-surface">
								<?php foreach ( $learning_outcomes as $outcome ) : ?>
									<li class="flex items-start gap-space-xs">
										<span class="material-symbols-outlined text-secondary text-[18px] mt-0.5 shrink-0">check_circle</span>
										<span><?php echo esc_html( $outcome ); ?></span>
									</li>
								<?php endforeach; ?>
							</ul>
						</div>
					</div>

					<!-- 2. ĐỀ CƯƠNG CHUYÊN ĐỀ CHI TIẾT (CURRICULUM MODULES) -->
					<div class="bg-surface-container-lowest rounded-xl p-space-xl shadow-sm border border-outline-variant/30">
						<div class="mb-space-lg">
							<span class="font-label-md text-label-md text-secondary uppercase block mb-space-xs">03 / Cấu trúc chương trình học</span>
							<h2 class="font-headline-md text-headline-md text-primary">Nội dung chuyên đề chi tiết cả năm học</h2>
							<p class="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
								Bám sát yêu cầu cần đạt của Chương trình GDPT 2018 (áp dụng đồng bộ cho cả 3 bộ sách Kết nối tri thức, Cánh diều, Chân trời sáng tạo) với hệ thống ngữ liệu đọc hiểu phong phú ngoài sách giáo khoa.
							</p>
						</div>

						<div class="divide-y divide-outline-variant/40">
							<?php foreach ( $modules as $idx => $mod ) : ?>
								<details class="group py-space-md first:pt-0 last:pb-0" <?php echo ( 0 === $idx || 1 === $idx ) ? 'open' : ''; ?>>
									<summary class="flex items-center justify-between gap-space-md cursor-pointer list-none">
										<div class="flex items-center gap-space-sm">
											<span class="w-8 h-8 rounded-lg bg-surface-container text-primary font-label-md text-label-md flex items-center justify-center shrink-0">
												0<?php echo esc_html( $idx + 1 ); ?>
											</span>
											<h3 class="font-headline-sm text-headline-sm text-primary group-hover:text-secondary transition-colors">
												<?php echo esc_html( $mod['title'] ); ?>
											</h3>
										</div>
										<div class="flex items-center gap-space-sm shrink-0">
											<span class="bg-primary-fixed text-on-primary-fixed px-space-sm py-space-xs rounded-lg font-label-sm text-label-sm">
												<?php echo esc_html( $mod['sessions'] ); ?>
											</span>
											<span class="material-symbols-outlined text-on-surface-variant transition-transform group-open:rotate-180">expand_more</span>
										</div>
									</summary>
									<div class="mt-space-sm pl-10 font-body-md text-body-md text-on-surface-variant">
										<?php echo esc_html( $mod['desc'] ); ?>
									</div>
								</details>
							<?php endforeach; ?>
						</div>
					</div>

					<!-- 3. QUY TRÌNH ĐÀO TẠO & CHẤM CHỮA CÁ NHÂN HÓA 4 BƯỚC -->
					<div class="bg-surface-container-low rounded-xl p-space-xl">
						<div class="mb-space-lg">
							<span class="font-label-md text-label-md text-secondary uppercase block mb-space-xs">04 / Quy trình kèm cặp chuẩn mực</span>
							<h2 class="font-headline-md text-headline-md text-primary">4 bước đồng hành cùng học viên mỗi tuần</h2>
						</div>

						<div class="grid grid-cols-1 md:grid-cols-2 gap-gutter">
							<div class="bg-surface-container-lowest rounded-xl p-space-lg flex flex-col gap-space-xs shadow-sm">
								<div class="flex items-center justify-between">
									<span class="font-label-md text-label-md text-secondary">BƯỚC 01</span>
									<span class="material-symbols-outlined text-primary">fact_check</span>
								</div>
								<h3 class="font-headline-sm text-headline-sm text-primary">Đánh giá năng lực đầu vào</h3>
								<p class="font-body-sm text-body-sm text-on-surface-variant">
									Học sinh làm bài đánh giá kỹ năng Đọc hiểu &amp; Viết miễn phí để giáo viên phân tích điểm mạnh, điểm khuyết và xếp lớp đúng trình độ.
								</p>
							</div>

							<div class="bg-surface-container-lowest rounded-xl p-space-lg flex flex-col gap-space-xs shadow-sm">
								<div class="flex items-center justify-between">
									<span class="font-label-md text-label-md text-secondary">BƯỚC 02</span>
									<span class="material-symbols-outlined text-primary">account_tree</span>
								</div>
								<h3 class="font-headline-sm text-headline-sm text-primary">Học qua Sơ đồ tư duy &amp; Thảo luận</h3>
								<p class="font-body-sm text-body-sm text-on-surface-variant">
									Khơi mở ý tưởng qua hệ thống câu hỏi gợi dẫn, lập dàn ý bằng sơ đồ tư duy trực quan thay vì đọc chép văn mẫu thụ động.
								</p>
							</div>

							<div class="bg-surface-container-lowest rounded-xl p-space-lg flex flex-col gap-space-xs shadow-sm">
								<div class="flex items-center justify-between">
									<span class="font-label-md text-label-md text-secondary">BƯỚC 03</span>
									<span class="material-symbols-outlined text-primary">rate_review</span>
								</div>
								<h3 class="font-headline-sm text-headline-sm text-primary">Chấm chữa bài chi tiết 1-1</h3>
								<p class="font-body-sm text-body-sm text-on-surface-variant">
									Từng bài viết hàng tuần được giáo viên nhận xét trực tiếp từ cách dùng từ, đặt câu, chuyển đoạn đến chiều sâu lập luận.
								</p>
							</div>

							<div class="bg-surface-container-lowest rounded-xl p-space-lg flex flex-col gap-space-xs shadow-sm">
								<div class="flex items-center justify-between">
									<span class="font-label-md text-label-md text-secondary">BƯỚC 04</span>
									<span class="material-symbols-outlined text-primary">insights</span>
								</div>
								<h3 class="font-headline-sm text-headline-sm text-primary">Sổ liên lạc học tập gửi Phụ huynh</h3>
								<p class="font-body-sm text-body-sm text-on-surface-variant">
									Cập nhật nhận xét sau mỗi buổi học và báo cáo điểm bài kiểm tra định kỳ hàng tháng qua Zalo để phụ huynh sát sao cùng con.
								</p>
							</div>
						</div>
					</div>

					<!-- 4. GIÁO VIÊN PHỤ TRÁCH CHUYÊN MÔN KHỐI -->
					<div class="bg-primary text-on-primary rounded-xl p-space-xl flex flex-col md:flex-row items-center gap-gutter">
						<img alt="<?php echo esc_attr( $defaults['teacher_name'] ); ?>" class="w-28 h-28 md:w-36 md:h-36 rounded-full object-cover shrink-0 border-2 border-tertiary-fixed" src="<?php echo esc_url( $defaults['teacher_avatar'] ); ?>" />
						<div class="flex flex-col gap-space-xs">
							<span class="self-start bg-tertiary-fixed text-on-tertiary-fixed px-space-sm py-space-xs rounded-lg font-label-sm text-label-sm mb-space-xs">
								Giáo viên phụ trách chuyên môn • <?php echo esc_html( $defaults['teacher_badge'] ); ?>
							</span>
							<h3 class="font-headline-md text-headline-md text-on-primary"><?php echo esc_html( $defaults['teacher_name'] ); ?></h3>
							<p class="font-label-md text-label-md text-tertiary-fixed-dim"><?php echo esc_html( $defaults['teacher_role'] ); ?></p>
							<p class="font-body-md text-body-md italic text-inverse-on-surface mt-space-xs">
								<?php echo esc_html( $defaults['teacher_quote'] ); ?>
							</p>
						</div>
					</div>

					<!-- 5. CÂU HỎI THƯỜNG GẶP (FAQ) -->
					<div class="bg-surface-container-lowest rounded-xl p-space-xl shadow-sm border border-outline-variant/30">
						<div class="mb-space-lg">
							<span class="font-label-md text-label-md text-secondary uppercase block mb-space-xs">05 / Giải đáp thắc mắc</span>
							<h2 class="font-headline-md text-headline-md text-primary">Câu hỏi thường gặp từ Phụ huynh</h2>
						</div>

						<div class="divide-y divide-outline-variant/40">
							<details class="group py-space-md first:pt-0" open>
								<summary class="flex items-center justify-between gap-space-md cursor-pointer list-none font-label-lg text-label-lg text-primary">
									<span>Con đang học bộ sách Kết nối tri thức / Cánh diều / Chân trời sáng tạo thì có theo học được không?</span>
									<span class="material-symbols-outlined text-on-surface-variant transition-transform group-open:rotate-180">expand_more</span>
								</summary>
								<p class="mt-space-sm font-body-sm text-body-sm text-on-surface-variant">
									Hoàn toàn phù hợp. Theo Chương trình GDPT mới, đề kiểm tra tại trường và đề thi của Sở GD&amp;ĐT đều sử dụng 100% ngữ liệu ngoài sách giáo khoa và đánh giá theo đặc trưng thể loại. Trung tâm dạy học sinh phương pháp gốc để đọc hiểu và phân tích mọi văn bản thuộc từng thể loại của cả 3 bộ sách.
								</p>
							</details>

							<details class="group py-space-md">
								<summary class="flex items-center justify-between gap-space-md cursor-pointer list-none font-label-lg text-label-lg text-primary">
									<span>Quy trình đăng ký kiểm tra năng lực đầu vào và học thử diễn ra như thế nào?</span>
									<span class="material-symbols-outlined text-on-surface-variant transition-transform group-open:rotate-180">expand_more</span>
								</summary>
								<p class="mt-space-sm font-body-sm text-body-sm text-on-surface-variant">
									Sau khi phụ huynh điền phiếu đăng ký, bộ phận chuyên môn sẽ liên hệ trong vòng 24 giờ để hẹn lịch kiểm tra đầu vào (45 phút) và xếp lớp học thử miễn phí phù hợp với năng lực cũng như mục tiêu của con.
								</p>
							</details>

							<details class="group py-space-md last:pb-0">
								<summary class="flex items-center justify-between gap-space-md cursor-pointer list-none font-label-lg text-label-lg text-primary">
									<span>Nếu học sinh bận việc gia đình hoặc ốm nghỉ học thì có được học bù không?</span>
									<span class="material-symbols-outlined text-on-surface-variant transition-transform group-open:rotate-180">expand_more</span>
								</summary>
								<p class="mt-space-sm font-body-sm text-body-sm text-on-surface-variant">
									Học sinh nghỉ học có phép sẽ được xếp lịch học bù với lớp tương đương trong tuần hoặc được trợ giảng chuyên môn phụ đạo riêng 30 phút trước buổi học kế tiếp, đồng thời nhận đầy đủ tài liệu và bài chấm chữa.
								</p>
							</details>
						</div>
					</div>

				</div>

				<!-- RIGHT 4 COLUMNS: STICKY REGISTRATION FORM & CONSULTATION CARD -->
				<aside class="lg:col-span-4 lg:sticky lg:top-28 flex flex-col gap-space-lg" id="form-dang-ky-khoa-hoc">
					<div class="bg-surface-container-lowest rounded-xl p-space-lg shadow-md border border-outline-variant/40">
						<div class="pb-space-md mb-space-md border-b border-outline-variant/30">
							<span class="font-label-sm text-label-sm text-secondary uppercase block mb-space-xs">Đăng ký giữ chỗ &amp; Học thử</span>
							<h3 class="font-headline-sm text-headline-sm text-primary">Tư vấn lộ trình <?php echo esc_html( $grade_badge ); ?></h3>
							<p class="font-body-sm text-body-sm text-on-surface-variant mt-space-xs">
								Để lại thông tin để nhận lịch kiểm tra năng lực đầu vào và tư vấn lộ trình học tập phù hợp nhất.
							</p>
						</div>

						<form class="flex flex-col gap-space-md" id="course-consultation-form">
							<input type="hidden" name="action" value="ttnv_submit_consultation" />
							<input type="hidden" name="nonce" value="<?php echo esc_attr( wp_create_nonce( 'ttnv_consult_nonce' ) ); ?>" />

							<div class="flex flex-col gap-space-xs">
								<label class="font-label-md text-label-md text-on-surface" for="course-parent-name">Họ tên phụ huynh / học sinh *</label>
								<input class="w-full bg-surface-container-low text-on-surface rounded-lg px-space-md py-space-sm font-body-sm text-body-sm focus:outline-none focus:bg-surface-container" id="course-parent-name" name="parent_name" placeholder="Ví dụ: Nguyễn Văn An" required type="text" />
							</div>

							<div class="flex flex-col gap-space-xs">
								<label class="font-label-md text-label-md text-on-surface" for="course-phone-number">Số điện thoại / Zalo *</label>
								<input class="w-full bg-surface-container-low text-on-surface rounded-lg px-space-md py-space-sm font-body-sm text-body-sm focus:outline-none focus:bg-surface-container" id="course-phone-number" name="phone_number" placeholder="09xx xxx xxx" required type="tel" />
							</div>

							<div class="flex flex-col gap-space-xs">
								<label class="font-label-md text-label-md text-on-surface" for="course-grade-select">Khóa học quan tâm *</label>
								<select class="w-full bg-surface-container-low text-on-surface rounded-lg px-space-md py-space-sm font-body-sm text-body-sm focus:outline-none focus:bg-surface-container" id="course-grade-select" name="grade_select" required>
									<option value="lop-6" <?php selected( $defaults['grade_code'], 'lop-6' ); ?>>Lớp 6 – Xây dựng nền tảng &amp; Cảm thụ</option>
									<option value="lop-7" <?php selected( $defaults['grade_code'], 'lop-7' ); ?>>Lớp 7 – Phát triển tư duy nghị luận</option>
									<option value="lop-8" <?php selected( $defaults['grade_code'], 'lop-8' ); ?>>Lớp 8 – Bứt phá kỹ năng viết &amp; Phân tích</option>
									<option value="lop-9" <?php selected( $defaults['grade_code'], 'lop-9' ); ?>>Lớp 9 – Luyện thi vào 10 &amp; Chuyên Văn</option>
								</select>
							</div>

							<div class="flex flex-col gap-space-xs">
								<label class="font-label-md text-label-md text-on-surface" for="course-consult-note">Mục tiêu hoặc lịch học mong muốn</label>
								<textarea class="w-full bg-surface-container-low text-on-surface rounded-lg px-space-md py-space-sm font-body-sm text-body-sm focus:outline-none focus:bg-surface-container" id="course-consult-note" name="consult_note" placeholder="Chia sẻ học lực hiện tại hoặc mục tiêu trường THPT của con..." rows="3"></textarea>
							</div>

							<button class="w-full bg-secondary text-on-secondary hover:bg-primary hover:text-on-primary py-space-md rounded-lg font-label-lg text-label-lg transition-colors shadow-sm cursor-pointer" id="course-submit-btn" type="submit">
								Đăng ký học thử miễn phí
							</button>

							<div class="hidden bg-primary-fixed text-on-primary-fixed rounded-lg p-space-md font-body-sm text-body-sm flex items-center gap-space-sm" id="course-form-success">
								<span class="material-symbols-outlined">check_circle</span>
								<span id="course-form-success-text">Cảm ơn Quý phụ huynh! Trung tâm sẽ liên hệ tư vấn trong vòng 24 giờ.</span>
							</div>

							<div class="hidden bg-error-container text-on-error-container rounded-lg p-space-md font-body-sm text-body-sm flex items-center gap-space-sm" id="course-form-error">
								<span class="material-symbols-outlined">error</span>
								<span id="course-form-error-text">Vui lòng kiểm tra lại thông tin.</span>
							</div>
						</form>

						<div class="mt-space-md pt-space-md border-t border-outline-variant/30 space-y-space-xs font-body-sm text-body-sm text-on-surface-variant">
							<div class="flex items-center gap-space-xs">
								<span class="material-symbols-outlined text-primary text-[18px]">call</span>
								<span>Hotline: <strong class="text-primary"><?php echo esc_html( $phone ); ?></strong></span>
							</div>
							<div class="flex items-start gap-space-xs">
								<span class="material-symbols-outlined text-primary text-[18px] mt-0.5">location_on</span>
								<span><?php echo esc_html( $address ); ?></span>
							</div>
						</div>
					</div>
				</aside>

			</div>
		</section>

		<!-- OTHER COURSES IN THE 6-9 ROADMAP -->
		<?php if ( ! empty( $other_courses ) ) : ?>
			<section class="w-full bg-surface-container-low py-16 border-t border-outline-variant/30">
				<div class="max-w-[1200px] mx-auto px-margin">
					<div class="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
						<div>
							<span class="font-label-md text-label-md text-secondary uppercase block mb-space-xs">Lộ trình liên thông THCS</span>
							<h2 class="font-headline-lg text-headline-lg text-primary">Các khóa học khác từ lớp 6 – 9</h2>
						</div>
						<a href="<?php echo esc_url( home_url( '/#khoa-hoc' ) ); ?>" class="inline-flex items-center gap-space-xs font-label-lg text-label-lg text-primary hover:text-secondary transition-colors">
							<span>Xem toàn bộ lộ trình</span>
							<span class="material-symbols-outlined text-[18px]">arrow_forward</span>
						</a>
					</div>

					<div class="grid grid-cols-1 md:grid-cols-3 gap-gutter">
						<?php
						foreach ( $other_courses as $oc ) :
							$oc_badge    = get_post_meta( $oc->ID, '_ttnv_grade_badge', true );
							$oc_feat     = get_post_meta( $oc->ID, '_ttnv_is_featured', true );
							$oc_icon     = get_post_meta( $oc->ID, '_ttnv_icon_name', true ) ?: 'menu_book';
							$oc_schedule = get_post_meta( $oc->ID, '_ttnv_schedule_info', true );
							$oc_badge_cl = ( '1' === (string) $oc_feat )
								? 'bg-secondary-fixed text-on-secondary-fixed'
								: 'bg-primary-fixed text-on-primary-fixed';
							?>
							<div class="group bg-surface-container-lowest rounded-xl p-space-lg shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-space-md">
								<div class="flex flex-col gap-space-sm">
									<div class="flex items-center justify-between">
										<span class="<?php echo esc_attr( $oc_badge_cl ); ?> px-space-sm py-space-xs rounded-lg font-label-sm text-label-sm">
											<?php echo esc_html( $oc_badge ); ?>
										</span>
										<span class="material-symbols-outlined text-primary"><?php echo esc_html( $oc_icon ); ?></span>
									</div>
									<h3 class="font-headline-sm text-headline-sm text-primary">
										<a href="<?php echo esc_url( get_permalink( $oc->ID ) ); ?>" class="hover:text-secondary transition-colors">
											<?php echo esc_html( $oc->post_title ); ?>
										</a>
									</h3>
									<p class="font-body-sm text-body-sm text-on-surface-variant">
										<?php echo esc_html( wp_strip_all_tags( $oc->post_content ) ); ?>
									</p>
								</div>
								<div class="pt-space-sm border-t border-outline-variant/30 flex items-center justify-between">
									<span class="font-label-sm text-label-sm text-on-surface-variant"><?php echo esc_html( $oc_schedule ); ?></span>
									<a href="<?php echo esc_url( get_permalink( $oc->ID ) ); ?>" class="inline-flex items-center gap-space-xs font-label-md text-label-md text-primary group-hover:text-secondary transition-colors">
										<span>Chi tiết</span>
										<span class="material-symbols-outlined text-[16px]">arrow_forward</span>
									</a>
								</div>
							</div>
						<?php endforeach; ?>
					</div>
				</div>
			</section>
		<?php endif; ?>

		<script>
			document.getElementById('course-consultation-form')?.addEventListener('submit', async function(e) {
				e.preventDefault();
				const form = this;
				const submitBtn = document.getElementById('course-submit-btn');
				const successBox = document.getElementById('course-form-success');
				const errorBox = document.getElementById('course-form-error');
				const formData = new FormData(form);

				submitBtn.disabled = true;
				submitBtn.textContent = 'Đang gửi đăng ký...';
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
							document.getElementById('course-form-success-text').textContent = result.data.message;
							successBox.classList.remove('hidden');
						}
						form.reset();
					} else {
						if (errorBox) {
							document.getElementById('course-form-error-text').textContent = result.data?.message || 'Vui lòng điền đầy đủ thông tin.';
							errorBox.classList.remove('hidden');
						}
					}
				} catch (err) {
					if (successBox) {
						successBox.classList.remove('hidden');
						form.reset();
					}
				} finally {
					submitBtn.disabled = false;
					submitBtn.textContent = 'Đăng ký học thử miễn phí';
				}
			});
		</script>
	</main>

<?php
endwhile;

get_footer();
