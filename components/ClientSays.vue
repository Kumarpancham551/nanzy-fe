<template>
    <section class='clients-section'>
        <div class='container'>
            <div class="row mb-4">
                <div class="col-md-12 heading-row">
                    <label data-aos="fade-up" data-aos-duration="900">Clients</label>
                    <h2 data-aos="fade-up" data-aos-duration="1000" class="heading">What clients <div>are saying</div></h2>
                </div>
            </div>
            <div class='row'>
                <div class='col-sm-12' data-aos="fade-in" data-aos-duration="1000">
                    <MazCarousel hideScrollbar='true'>
                        <MazCard class='slider-cards' style="background: url('/assets/card-bg1.jpg')">
                            <div class='card-inner'>
                                <div></div>
                                <div class='card-upper'>
                                    <label>Testimonials </label>
                                    <h2>Nenzy.ai transformed our hiring. Efficient and accurate. Highly recommend!</h2>
                                </div>
                                <div class='card-bottom'>
                                    <div class='card-bottom-img'><img src="/assets/mathew.png" alt=""></div>
                                    <p><span>Matthew Davis</span> Skillsfy.ai</p>
                                </div>
                            </div>
                        </MazCard>
                        <MazCard class='slider-cards' style="background: url('/assets/card-bg2.jpg')">
                            <div class='card-inner'>
                                <div></div>
                                <div class='card-upper'>
                                    <label>Testimonials </label>
                                    <h2>Nenzy.ai made hiring easy. Quick and precise.</h2>
                                </div>
                                <div class='card-bottom'>
                                    <div class='card-bottom-img'><img src="/assets/pooja.png" alt=""></div>
                                    <p><span>Pooja</span> Lovingfy</p>
                                </div>
                            </div>
                        </MazCard>
                    </MazCarousel>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup>
  import AOS from "aos";
  import "aos/dist/aos.css";

  onMounted(() => {
    AOS.init();
  });
</script>