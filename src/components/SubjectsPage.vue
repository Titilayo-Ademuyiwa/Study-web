<script>
     export default{
        name : "SubjectsPage",
        methods:{
            select(subject){
                this.$emit('selectSubject', subject)
            }
        }
    }
</script>

<template>
     <div class="subjects-container">
        <div @click="select('Mat')" class="subject" id="one">Mathematics</div>
        <div @click="select('Che')" class="subject" id="two">Chemistry</div>
        <div @click="select('Phy')" class="subject" id="three">Physics</div>
        <div @click="select('Bio')" class="subject" id="four">Biology</div>
        <div @click="select('Agric')" class="subject" id="five">Agicutural Science</div>
        <div @click="select('Geo')" class="subject" id="six">Geography</div>
        <div @click="select('Csc')" class="subject" id="seven">Computer Studies</div>
        <div @click="select('He')" class="subject" id="eight">Health Education</div>
        <div @click="select('Phe')" class="subject" id="nine">Physical Education</div>
    </div>
</template>

<style scoped>
    .subjects-container{
        .subject{
            cursor: pointer;
        }
    }
</style>
