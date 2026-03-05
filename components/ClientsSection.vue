<template>
  <section class="client-details">
      <div class="container">
        <div class='client-details-card'>
        <div class="row">
          <div class="col-md-12">
            <div class="client-row-uppaer">
              <div class="cru-left">
                <div class="heading-row" data-aos="fade-up" data-aos-duration="800">
                  <label>Interviews</label>
                  <h2 class="heading">
                    Interview questions
                    <div>from top companies.</div>
                  </h2>
                </div>
                <div class="clients-counts" data-aos="fade-up" data-aos-duration="900">
                  <div class="initial-text">N.</div>
                  <div class="count-right">25k+ roles</div>
                </div>
              </div>
              <div class="cru-right">
                <NuxtLink
                  class="getstart-link"
                  to="/dashboard"
                  data-aos="fade-up"
                  data-aos-duration="1200"
                >
                  Start Hiring
                  <span>
                    <svg width="26.001" height="14.872" viewBox="0 0 26.001 14.872">
                      <path
                        id="Path_339317"
                        data-name="Path 339317"
                        d="M5.363,30.34a.773.773,0,0,1,.7-.467H28.876l-5-5.76a.744.744,0,1,1,1.109-.992l6.11,7.015a.8.8,0,0,1,.175.613v.058c0,.058-.029.088-.029.146h0a.4.4,0,0,1-.088.117c0,.029-.029.029-.029.058h0l-6.081,6.365a.718.718,0,0,1-.554.263.792.792,0,0,1-.5-.175.716.716,0,0,1-.058-1.05l4.914-5.139H6.033a.753.753,0,0,1-.759-.759C5.3,30.544,5.333,30.428,5.363,30.34Z"
                        transform="translate(-5.275 -22.883)"
                      />
                    </svg>
                  </span>
                </NuxtLink>
                <table class="counts-tables" data-aos="fade-up" data-aos-duration="1100">
                  <tr>
                    <th>COMPANIES</th>
                    <th>Interviews</th>
                    <th>COUNTRIES</th>
                  </tr>
                  <tr>
                    <td>20+</td>
                    <td>250K</td>
                    <td>4</td>
                  </tr>
                </table>
              </div>
            </div>
          </div>
          <div class="col-md-12">
            <div class="client-row-lower"><div class="client-row-lower-inner"></div></div>
          </div>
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
